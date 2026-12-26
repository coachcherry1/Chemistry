/* voice.js: reads a question aloud with the browser's own voice and says which word it has reached.
 *
 *   Voice.read(chunks, { onword, onend, silent })   -> { stop() }
 *        chunks   [{ text, marks: [[character, word], ...] }]: what to say, and where each word on screen begins
 *        onword   called with the number of the last word that has been read
 *        silent   no voice: the words come at reading pace
 *   Voice.say(text, onend, speed)      one line, such as "5 seconds" or an explanation; at the reading speed unless one is given
 *   Voice.stop()
 *   Voice.list()         the English voices on this computer
 *   Voice.ok()           is there a voice at all?
 *
 * Nothing is downloaded and nothing leaves the computer. Some voices do not report the words they speak, so the pace is
 * also estimated from the clock and corrected after every sentence. If the voice does not start within three seconds, the
 * words go on without it at reading pace, so the clocks and an early buzz still work.
 */
var Voice = (function () {
  'use strict';

  var synth = window.speechSynthesis || null, Utter = window.SpeechSynthesisUtterance || null;
  var voices = [], chosen = null, rate = 1, dead = false, watchers = [], keep = [];
  /* characters a second at rate 1; measured again after every sentence */
  var pace = 14.5;
  var token = 0;

  function load() {
    if (!synth) return;
    var all = [];
    try { all = synth.getVoices() || []; } catch (e) { all = []; }
    voices = all.filter(function (v) { return /^en([-_]|$)/i.test(v.lang || ''); });
    /* American voices first, then the ones that live on the computer */
    voices.sort(function (a, b) { return score(b) - score(a); });
    watchers.forEach(function (f) { f(); });
  }
  function score(v) { return (/en[-_]US/i.test(v.lang) ? 4 : 0) + (v.localService ? 2 : 0) + (v['default'] ? 1 : 0); }

  if (synth) {
    load();
    try { synth.addEventListener('voiceschanged', load); } catch (e) { synth.onvoiceschanged = load; }
  }

  function ok() { return !!(synth && Utter && voices.length && !dead); }

  function voice() {
    for (var i = 0; i < voices.length; i++) if (voices[i].name === chosen) return voices[i];
    return voices[0] || null;
  }

  function utter(text, speed) {
    var u = new Utter(text), v = voice();
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-US';
    u.rate = speed || rate;
    /* Chrome forgets an utterance that nothing points to, and its end never comes */
    keep.push(u);
    if (keep.length > 12) keep.shift();
    return u;
  }

  function hush() { if (synth) try { synth.cancel(); } catch (e) { /* nothing to stop */ } }

  function stop() { token++; hush(); }

  /* the words of one chunk at reading pace, until next() or a stop */
  function walk(chunk, mine, speed, onword, done) {
    var start = Date.now(), len = chunk.text.length + 4, k = 0, timer;
    (function step() {
      if (mine !== token) return;
      var at = (Date.now() - start) / 1000 * pace * speed;
      while (k < chunk.marks.length && chunk.marks[k][0] <= at) onword(chunk.marks[k++][1]);
      if (at >= len) { if (done) done(); return; }
      timer = setTimeout(step, 40);
    })();
    return { stop: function () { clearTimeout(timer); } };
  }

  function read(chunks, opt) {
    stop();
    var mine = token, i = 0, onword = opt.onword || function () {}, onend = opt.onend || function () {};
    var silent = opt.silent || !ok();

    function next() {
      if (mine !== token) return;
      if (i >= chunks.length) { onend(); return; }
      var c = chunks[i++];
      if (silent) {
        /* the introduction is only for the ear */
        if (!c.marks.length && c.intro) { next(); return; }
        walk(c, mine, rate, onword, next);
        return;
      }
      speak(c);
    }

    function finish(c) { if (c.marks.length) onword(c.marks[c.marks.length - 1][1]); next(); }

    function speak(c) {
      var u = utter(c.text), began = 0, heard = 0, over = false, pacer = null, dog;
      var close = function () { over = true; clearTimeout(dog); if (pacer) pacer.stop(); };
      dog = setTimeout(function () {
        if (over || began || mine !== token) return;
        /* no sound after three seconds: go on without the voice */
        close(); dead = true; silent = true; hush();
        watchers.forEach(function (f) { f(); });
        i--; next();
      }, 3000);
      u.onstart = function () {
        if (over || mine !== token) return;
        began = Date.now(); clearTimeout(dog);
        /* the estimate runs a little behind, and gives way as soon as the voice reports a word */
        setTimeout(function () { if (!over && !heard && mine === token) pacer = walk({ text: c.text, marks: c.marks.filter(function (m) { return m[0] > pace * rate * 0.35; }).map(function (m) { return [m[0] - pace * rate * 0.35, m[1]]; }) }, mine, rate, onword); }, 350);
        if (c.marks.length && c.marks[0][0] < 4) onword(c.marks[0][1]);
      };
      u.onboundary = function (e) {
        if (over || mine !== token || (e.name && e.name !== 'word')) return;
        if (!heard++ && pacer) { pacer.stop(); pacer = null; }
        var w = -1;
        for (var k = 0; k < c.marks.length && c.marks[k][0] <= e.charIndex + 1; k++) w = c.marks[k][1];
        if (w >= 0) onword(w);
      };
      u.onend = function () {
        if (over || mine !== token) return;
        close();
        var sec = (Date.now() - began) / 1000;
        if (began && sec > 0.8 && c.text.length > 30) pace = Math.max(8, Math.min(24, 0.6 * pace + 0.4 * c.text.length / sec / rate));
        finish(c);
      };
      u.onerror = function (e) {
        if (over || mine !== token) return;
        close();
        if (e && (e.error === 'interrupted' || e.error === 'canceled')) return;
        silent = true; i--; next();
      };
      try { synth.resume(); synth.speak(u); } catch (e) { close(); silent = true; i--; next(); }
    }

    /* Chrome drops a line spoken in the same moment as cancel() */
    setTimeout(next, silent ? 0 : 70);
    return { stop: function () { if (mine === token) stop(); } };
  }

  function say(text, onend, speed) {
    stop();
    if (!ok()) { if (onend) onend(); return; }
    var mine = token;
    pieces(text).forEach(function (t, k, all) {
      setTimeout(function () {
        if (mine !== token) return;
        var u = utter(t, speed);
        if (k === all.length - 1) u.onend = u.onerror = function () { if (mine === token && onend) onend(); };
        try { synth.speak(u); } catch (e) { /* no voice after all */ }
      }, 70);
    });
  }

  /* long lines are said in pieces of a sentence or two: some voices stop after fifteen seconds */
  function pieces(text) {
    var out = [], at = 0;
    while (at < text.length) {
      if (text.length - at <= 190) { out.push(text.slice(at)); break; }
      var cut = -1, m, re = /[.?!;:,] /g;
      re.lastIndex = at + 60;
      while ((m = re.exec(text)) && m.index < at + 190) cut = m.index + 2;
      if (cut < 0) { cut = text.lastIndexOf(' ', at + 190) + 1; if (cut <= at) cut = text.length; }
      out.push(text.slice(at, cut));
      at = cut;
    }
    return out;
  }

  /* a short buzzer, made here so that no sound file is needed */
  var ctx = null;
  function buzz() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ctx = ctx || new AC();
      if (ctx.state === 'suspended') ctx.resume();
      var o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
      o.type = 'square'; o.frequency.value = 415;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.07, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
      o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.3);
    } catch (e) { /* no sound */ }
  }

  return {
    read: read, say: say, stop: stop, buzz: buzz, pieces: pieces, ok: ok,
    list: function () { return voices.slice(); },
    use: function (name) { chosen = name; dead = false; },
    current: function () { var v = voice(); return v ? v.name : ''; },
    rate: function (r) { if (r) rate = r; return rate; },
    onchange: function (f) { watchers.push(f); }
  };
})();
