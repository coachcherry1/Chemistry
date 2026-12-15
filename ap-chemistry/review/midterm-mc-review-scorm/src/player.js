/* player.js: the retrieval-practice player for a mixed multiple-choice set (SCORM 1.2).
 *
 * The teacher's Claude Chat player, kept: no topic label on a new question; a wrong submit is struck out with
 * feedback on that mistake, and the other choices lock for LOCK_MS so the feedback gets read; answer until right,
 * then a worked explanation; a missed question comes back RETURN_GAP questions later with its choices reshuffled,
 * up to MAX_RETURNS times; the score is first-try accuracy; one interaction per question per run; resume.
 *
 * Added for this repository's house rules: a click only selects a choice and Submit answer grades it; question and
 * picture on the left, choices on the right (a Chromebook at 1366 x 520); picture choices; dark mode; an equations
 * drawer; saves in localStorage when there is no LMS; a random interleaved order for every
 * run, the first included; retakes keep the best score.
 *
 * Teacher link: ?item=<id or number> opens one question on its own (nothing is saved); the number is the teacher
 * copy's.
 */
(function () {
  "use strict";
  var LOCK_MS = 6000;      // time a student must spend reading feedback before trying again
  var RETURN_GAP = 4;      // a missed question comes back after this many other questions
  var MAX_RETURNS = 2;     // a question can come back at most this many times
  var SCHEMA = DATA.schema;
  var STORE = DATA.storeKey;
  var ITEMS = {};
  DATA.items.forEach(function (it) { ITEMS[it.id] = it; });
  var N = DATA.items.length;
  var LETTERS = "ABCD";

  // ---------------------------------------------------------------- SCORM 1.2
  var API = null, startTime = new Date(), finished = false;
  function findAPI(win) {
    var tries = 0;
    while (win && !win.API && win.parent && win.parent !== win && tries < 500) { tries++; win = win.parent; }
    return win && win.API ? win.API : null;
  }
  function getAPI() {
    var a = null;
    try { a = findAPI(window); } catch (e) { a = null; }
    if (!a) { try { if (window.opener) a = findAPI(window.opener); } catch (e) { a = null; } }
    return a;
  }
  function sGet(k) { if (!API) return ""; try { return String(API.LMSGetValue(k) || ""); } catch (e) { return ""; } }
  function sSet(k, v) { if (!API) return; try { API.LMSSetValue(k, String(v)); } catch (e) { /* ignore */ } }
  function sCommit() { if (!API) return; try { API.LMSCommit(""); } catch (e) { /* ignore */ } }
  function pad(n, w) { n = String(n); while (n.length < w) n = "0" + n; return n; }
  function scormTime(ms) {
    var s = ms / 1000, h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = (s % 60).toFixed(2);
    return pad(h, 4) + ":" + pad(m, 2) + ":" + (Number(sec) < 10 ? "0" : "") + sec;
  }
  function clockTime(d) { return pad(d.getHours(), 2) + ":" + pad(d.getMinutes(), 2) + ":" + pad(d.getSeconds(), 2); }
  function finish() {
    if (!API || finished) return;
    finished = true;
    sSet("cmi.core.session_time", scormTime(new Date() - startTime));
    sCommit();
    try { API.LMSFinish(""); } catch (e) { /* the LMS may already have closed */ }
  }

  var params = {};
  location.search.replace(/^\?/, "").split("&").forEach(function (kv) {
    if (!kv) return;
    var i = kv.indexOf("=");
    params[decodeURIComponent(i < 0 ? kv : kv.slice(0, i))] = i < 0 ? "" : decodeURIComponent(kv.slice(i + 1));
  });
  var TEACHER = Object.prototype.hasOwnProperty.call(params, "item");

  if (!TEACHER) API = getAPI();
  if (API) {
    try { API.LMSInitialize(""); } catch (e) { /* ignore */ }
    var st = sGet("cmi.core.lesson_status");
    if (st === "" || st === "not attempted") sSet("cmi.core.lesson_status", "incomplete");
    sCommit();
  }
  window.addEventListener("pagehide", finish);
  window.addEventListener("beforeunload", finish);

  // ---------------------------------------------------------------- order of a run
  /* Every run, the first included, gets its own random order: no two neighbours share a strand, and the items of each
     APART group are at least MIN_GAP apart. Each slot is drawn from every strand allowed there, weighted by (items it
     has left)^1.5, so any topic and any question can come first; the power makes up for a strand never following
     itself, so every topic is spread evenly through the run instead of piling up at the end (checked on 6000 orders:
     within 8 points of its share at every position). A strand is forced only when the rest could not be spread out
     otherwise (with R slots left, no strand may hold more than half of them). Tried again on a dead end; the last
     resort, which only drops APART, cannot dead-end. */
  var lastAttempts = 0;
  function tryOrder(rand, useApart) {
    var partner = {};
    /* an item may sit in more than one group (t07 with t06 and with t10): keep every partner */
    if (useApart) (DATA.apart || []).forEach(function (g) { g.forEach(function (id) { partner[id] = (partner[id] || []).concat(g); }); });
    var left = {}, out = [];
    DATA.items.forEach(function (it) { (left[it.s] = left[it.s] || []).push(it.id); });
    Object.keys(left).forEach(function (s) { shuffle(left[s], rand); });
    while (out.length < N) {
      var R = N - out.length, prev = out.length ? ITEMS[out[out.length - 1]].s : null;
      var cands = [], total = 0;
      Object.keys(left).forEach(function (s) {
        if (s === prev || !left[s].length) return;
        /* after this slot (R - 1 left, s just used) every strand must still fit */
        if (left[s].length - 1 > Math.floor((R - 1) / 2)) return;
        for (var o in left) if (o !== s && left[o].length > Math.ceil((R - 1) / 2)) return;
        for (var k = 0; k < left[s].length; k++) {
          var id = left[s][k], g = partner[id], fine = true;
          if (g) g.forEach(function (other) {
            if (other === id) return;
            var at = out.indexOf(other);
            if (at >= 0 ? out.length - at < DATA.minGap : R - 1 < DATA.minGap) fine = false;
          });
          if (fine) { var w = Math.pow(left[s].length, 1.5); cands.push({ s: s, k: k, w: w }); total += w; break; }
        }
      });
      if (!cands.length) return null;
      var x = rand() * total, pick = cands[cands.length - 1];
      for (var c = 0; c < cands.length; c++) { x -= cands[c].w; if (x < 0) { pick = cands[c]; break; } }
      out.push(left[pick.s].splice(pick.k, 1)[0]);
    }
    return out;
  }
  function makeOrder(rand, last) {
    rand = rand || Math.random;
    for (var attempt = 1; !last && attempt <= 400; attempt++) {
      var o = tryOrder(rand, true);
      if (o) { lastAttempts = attempt; return o; }
    }
    lastAttempts = 0;
    return tryOrder(rand, false);
  }

  // ---------------------------------------------------------------- state
  /* q: queue of item ids, p: position, f: first-try result per item (1 or 0), r: returns per item,
     w: wrong submits on the current presentation, d: this run finished, b: best score (-1 for none),
     n: runs finished, ni: interactions written. Saved as cmi.suspend_data (localStorage without an LMS). */
  var S = null;
  function freshRun(keep) {
    return { v: SCHEMA, q: makeOrder(), p: 0, f: {}, r: {}, w: 0, d: 0,
             b: keep ? keep.b : -1, n: keep ? keep.n : 0, ni: keep ? keep.ni : 0 };
  }
  function save() {
    if (TEACHER) return;
    var json = JSON.stringify(S);
    if (API) {
      sSet("cmi.suspend_data", json);
      sSet("cmi.core.lesson_location", String(S.p));
      sSet("cmi.core.exit", "suspend");   /* always: SCORM 1.2 only promises a resume after a suspend exit */
      sCommit();
    } else {
      try { localStorage.setItem(STORE, json); } catch (e) { /* private browsing */ }
    }
  }
  function load() {
    var raw = "";
    if (API) raw = sGet("cmi.suspend_data");
    else { try { raw = localStorage.getItem(STORE) || ""; } catch (e) { raw = ""; } }
    var o = null;
    if (raw) { try { o = JSON.parse(raw); } catch (e) { o = null; } }
    /* The LMS's score is the floor for the best score, even if it started a new attempt with empty suspend_data. */
    var lms = parseFloat(sGet("cmi.core.score.raw"));
    var st;
    if (o && o.v === SCHEMA && o.q && o.q.every(function (id) { return ITEMS[id]; })) st = o;
    /* an older version's save: keep the best score and the count of runs, start a new run */
    else if (o && typeof o.b === "number") st = freshRun({ b: o.b, n: o.n || 0, ni: o.ni || 0 });
    /* no save but a score: a run was finished before */
    else st = freshRun(isNaN(lms) ? null : { b: lms, n: 1, ni: 0 });
    if (!isNaN(lms) && lms > st.b) {
      st.b = lms;
      if (st.n < 1) st.n = 1;
    }
    return st;
  }

  function firstCount() { var c = 0; for (var k in S.f) if (S.f[k] === 1) c++; return c; }
  function runScore() { return Math.round(100 * firstCount() / N); }
  function finishedCount() {
    var remaining = {};
    for (var i = S.p; i < S.q.length; i++) remaining[S.q[i]] = 1;
    var c = 0;
    DATA.items.forEach(function (it) { if (!remaining[it.id]) c++; });
    return c;
  }

  function recordInteraction(it, ci, correct, latencyMs) {
    if (!API) return;
    var n = parseInt(sGet("cmi.interactions._count"), 10);
    if (isNaN(n)) n = S.ni;
    var base = "cmi.interactions." + n + ".";
    var correctIdx = 0;
    it.choices.forEach(function (c, i) { if (c.ok) correctIdx = i; });
    sSet(base + "id", it.id + (S.n ? "-run" + (S.n + 1) : ""));
    sSet(base + "type", "choice");
    sSet(base + "time", clockTime(new Date()));
    sSet(base + "correct_responses.0.pattern", "abcd".charAt(correctIdx));
    sSet(base + "student_response", "abcd".charAt(ci));
    sSet(base + "result", correct ? "correct" : "wrong");
    sSet(base + "latency", scormTime(latencyMs));
    S.ni = n + 1;
  }

  function reportRun() {
    var score = runScore();
    S.b = Math.max(S.b, score);
    S.n += 1;
    S.d = 1;
    if (API) {
      sSet("cmi.core.score.min", "0");
      sSet("cmi.core.score.max", "100");
      sSet("cmi.core.score.raw", String(S.b));
      sSet("cmi.core.lesson_status", "completed");
    }
    save();
    return score;
  }

  // ---------------------------------------------------------------- rendering
  var app = document.getElementById("app");
  function shuffle(a, rand) {
    rand = rand || Math.random;
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rand() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function img(spec) {
    var im = new Image();
    im.src = spec.src; im.alt = spec.alt || ""; im.width = spec.w; im.height = spec.h;
    return im;
  }

  var refOpen = false;
  function toggleRef(force) {
    refOpen = force === undefined ? !refOpen : force;
    var panel = document.getElementById("ref");
    var btn = document.getElementById("refbtn");
    if (panel) panel.hidden = !refOpen;
    if (btn) btn.setAttribute("aria-expanded", refOpen ? "true" : "false");
    if (refOpen && panel) panel.querySelector(".close").focus();
    else if (btn) btn.focus();
  }
  function refPanel() {
    var p = el("div", "ref", "<button type='button' class='btn small secondary close'>Close</button>" + DATA.reference);
    p.id = "ref"; p.hidden = !refOpen; p.setAttribute("role", "dialog"); p.setAttribute("aria-label", "Equations and constants");
    p.querySelector(".close").onclick = function () { toggleRef(false); };
    return p;
  }

  function header(nextBtn) {
    var h = el("header", "top");
    h.appendChild(el("h1", null, DATA.title));
    var done = finishedCount();
    h.appendChild(el("div", "meta", TEACHER ? "Teacher view: one question, nothing saved" :
      (S.d ? "Finished" : "Finished " + done + " of " + N + (S.n ? " (try " + (S.n + 1) + ")" : ""))));
    var rb = el("button", "btn small secondary", "Equations");
    rb.type = "button"; rb.id = "refbtn"; rb.setAttribute("aria-expanded", "false"); rb.setAttribute("aria-controls", "ref");
    rb.onclick = function () { toggleRef(); };
    h.appendChild(rb);
    if (nextBtn) h.appendChild(nextBtn);
    app.appendChild(h);
    var bar = el("div", "bar"); var fill = el("div"); fill.style.width = (100 * (TEACHER ? 0 : done) / N) + "%";
    bar.appendChild(fill); app.appendChild(bar);
    app.appendChild(refPanel());
  }

  function renderIntro() {
    window.onresize = null;
    app.innerHTML = "";
    header(null);
    var d = el("div", "intro");
    d.innerHTML =
      "<p>This is <b>practice only</b>: it does not count toward your grade. It has " + N + " multiple-choice questions on " +
      DATA.subject + ". The topics are mixed on purpose, so think about what each question is really asking before you " +
      "answer.</p>" +
      "<ul>" +
      "<li>Answer from memory first. " + DATA.allowed + "</li>" +
      "<li>Click a choice to select it (you can change your mind), then press <b>Submit answer</b>.</li>" +
      "<li>If your answer is wrong you will see feedback about that mistake. Read it; the choices unlock after a few seconds. " +
      "You must reach the correct answer before moving on.</li>" +
      "<li>Questions you miss come back later in the review, with the answers in a different order.</li>" +
      "<li>At the end you will see how many you got right on your <b>first try</b>, topic by topic. That shows you what to " +
      "study before the midterm, so take your time and answer honestly instead of guessing. You can take the whole set " +
      "again later for more practice.</li>" +
      "<li>If you leave and come back, you will pick up where you left off.</li>" +
      "</ul>";
    app.appendChild(d);
    var c = el("div", "center");
    var b = el("button", "btn", S.p > 0 ? "Continue" : "Begin");
    b.type = "button";
    b.onclick = renderQuestion;
    c.appendChild(b);
    app.appendChild(c);
    if (!API) app.appendChild(el("p", "preview", "Not connected to an LMS: your progress is saved in this browser only, and no score is sent."));
    b.focus();
  }

  function renderQuestion(teacherId) {
    var id;
    if (TEACHER) id = teacherId;
    else {
      if (S.p >= S.q.length) return renderSummary();
      id = S.q[S.p];
    }
    var it = ITEMS[id];
    app.innerHTML = "";
    var topNext = el("button", "btn small", S && S.p + 1 >= S.q.length ? "See results" : "Next question");
    topNext.type = "button"; topNext.hidden = true; topNext.className = "btn small next-top";
    header(topNext);

    var isReturn = false;
    if (!TEACHER) for (var i = 0; i < S.p; i++) if (S.q[i] === id) { isReturn = true; break; }
    var firstPresentation = !TEACHER && !isReturn && !(id in S.f);
    var shownAt = new Date();
    var wrongThisTime = TEACHER ? 0 : (S.w || 0);

    var wrap = el("div", "qwrap");
    var left = el("div", "qleft"), right = el("div", "qright");
    wrap.appendChild(left); wrap.appendChild(right);
    app.appendChild(wrap);

    /* no topic label on new questions: students must recognize what kind of problem it is (interleaving) */
    if (isReturn) left.appendChild(el("div", "tag return", "Review: you missed this one earlier"));
    var stemEl = el("div", "stem", it.stem);
    stemEl.setAttribute("data-id", id);
    left.appendChild(stemEl);
    if (it.table) {
      var t = el("table", "data");
      it.table.forEach(function (row, r) {
        var tr = el("tr");
        row.forEach(function (cell) { tr.appendChild(el(r === 0 ? "th" : "td", null, cell)); });
        t.appendChild(tr);
      });
      left.appendChild(t);
    }
    if (it.img) {
      var f = el("figure", "stemfig");
      f.appendChild(img(it.img));
      left.appendChild(f);
    }
    /* scaffolding for a skill the class saw less of: the steps to think through, in order, above the choices */
    if (it.steps) {
      var st = el("div", "steps");
      st.innerHTML = "<div class='sh'>Think it through, one step at a time:</div><ol>" +
        it.steps.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ol>";
      right.appendChild(st);
    }

    var order = it.choices.map(function (c, k) { return k; });
    if (!it.fixed) shuffle(order);
    var box = el("div", "choices" + (it.grid ? " grid" : ""));
    box.setAttribute("role", "group");
    box.setAttribute("aria-label", "Answer choices");
    var buttons = [];
    var selected = -1;
    order.forEach(function (ci, pos) {
      var c = it.choices[ci];
      var b = el("button", "choice");
      b.type = "button";
      b.setAttribute("aria-pressed", "false");
      b.setAttribute("data-ci", ci);
      if (c.img) {
        var side = el("span", "side");
        side.appendChild(el("span", "letter", LETTERS.charAt(pos) + "."));
        side.appendChild(el("span", "mark"));
        b.appendChild(side);
        b.appendChild(img(c.img));
        b.appendChild(el("span", "sr", c.t));
      } else {
        b.appendChild(el("span", "letter", LETTERS.charAt(pos) + "."));
        b.appendChild(el("span", "txt", c.t));
        b.appendChild(el("span", "mark"));
      }
      b.onclick = function () { select(ci, b); };
      buttons.push(b);
      box.appendChild(b);
    });
    right.appendChild(box);
    var actions = el("div", "actions");
    var submit = el("button", "btn submit-answer", "Submit answer");
    submit.type = "button"; submit.disabled = true;
    submit.onclick = function () { grade(); };
    var wait = el("span", "wait");
    wait.setAttribute("aria-live", "polite");
    actions.appendChild(submit); actions.appendChild(wait);
    right.appendChild(actions);
    var fb = el("div", "fb");
    fb.style.display = "none";
    fb.setAttribute("aria-live", "polite");
    right.appendChild(fb);
    var nextWrap = el("div", "actions");
    right.appendChild(nextWrap);
    var locked = false, answered = false;

    function setLock(on) {
      locked = on;
      buttons.forEach(function (b) {
        if (b.classList.contains("wrong")) return;
        b.disabled = on; b.classList.toggle("locked", on);
      });
      submit.disabled = on || selected < 0;
    }

    function select(ci, btn) {
      if (locked || answered || btn.classList.contains("wrong")) return;
      selected = ci;
      buttons.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("selected", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      submit.disabled = false;
    }

    function goNext() {
      if (TEACHER) return;
      document.onkeydown = null;
      renderQuestion();
    }

    function grade() {
      if (locked || answered || selected < 0) return;
      var ci = selected, btn = null;
      buttons.forEach(function (b) { if (Number(b.getAttribute("data-ci")) === ci) btn = b; });
      var c = it.choices[ci];
      if (firstPresentation && !(id in S.f)) {
        S.f[id] = c.ok ? 1 : 0;
        recordInteraction(it, ci, c.ok, new Date() - shownAt);
      }
      selected = -1;
      btn.classList.remove("selected");
      btn.setAttribute("aria-pressed", "false");
      if (c.ok) {
        answered = true;
        btn.classList.add("right");
        btn.querySelector(".mark").textContent = it.grid ? "✓" : "✓ Correct";
        buttons.forEach(function (b) { b.disabled = true; });
        submit.remove();
        /* the worked solution needs the room: the other choices fold away (a button shows them again) */
        if (buttons.length > 1) {
          var others = buttons.filter(function (b) { return b !== btn; });
          var shown = false;
          var tog = el("button", "btn small secondary show-choices", "Show all choices");
          tog.type = "button";
          tog.setAttribute("aria-expanded", "false");
          tog.onclick = function () {
            shown = !shown;
            others.forEach(function (b) { b.classList.toggle("folded", !shown); });
            tog.textContent = shown ? "Hide the other choices" : "Show all choices";
            tog.setAttribute("aria-expanded", shown ? "true" : "false");
            fitAll();
          };
          others.forEach(function (b) { b.classList.add("folded"); });
          actions.insertBefore(tog, wait);
        }
        fb.className = "fb good"; fb.style.display = "block";
        var note = "";
        if (!TEACHER && wrongThisTime > 0) {
          var r = S.r[id] || 0;
          if (r < MAX_RETURNS) {
            note = "<div class='note'>Because you missed this question, it will come back later in the review.</div>";
            var at = Math.min(S.p + 1 + RETURN_GAP, S.q.length);
            S.q.splice(at, 0, id);
            S.r[id] = r + 1;
          }
        }
        fb.innerHTML = "<div class='head'>Correct.</div><div>" + it.explain + "</div>" + note;
        if (it.eimg) {
          var xf = el("figure", "xfig");
          xf.appendChild(img(it.eimg));
          left.appendChild(xf);
        }
        fitAll();
        wait.textContent = "";
        if (TEACHER) return;
        S.w = 0; S.p += 1;
        var last = S.p >= S.q.length;
        if (last) reportRun(); else save();
        var nb = el("button", "btn next", last ? "See results" : "Next question");
        nb.type = "button";
        nb.onclick = goNext;
        nextWrap.appendChild(nb);
        topNext.textContent = nb.textContent;
        topNext.hidden = false;
        topNext.onclick = goNext;
        fitAll();
        nb.focus();
      } else {
        wrongThisTime += 1;
        if (!TEACHER) { S.w = wrongThisTime; save(); }
        btn.classList.add("wrong");
        btn.disabled = true;
        btn.setAttribute("aria-disabled", "true");
        btn.querySelector(".mark").textContent = "✗";
        fb.className = "fb bad"; fb.style.display = "block";
        fb.innerHTML = "<div class='head'>Not quite.</div><div>" + c.fb + "</div>";
        fitAll();
        setLock(true);
        var leftS = Math.ceil(LOCK_MS / 1000);
        wait.textContent = "Read the feedback. You can try again in " + leftS + " s.";
        var timer = setInterval(function () {
          leftS -= 1;
          if (leftS > 0) { wait.textContent = "Read the feedback. You can try again in " + leftS + " s."; }
          else {
            clearInterval(timer);
            setLock(false);
            wait.textContent = "Choose again, then submit.";
            for (var k = 0; k < buttons.length; k++) if (!buttons[k].disabled) { buttons[k].focus(); break; }
          }
        }, 1000);
      }
    }

    document.onkeydown = function (e) {
      if (refOpen) { if (e.key === "Escape") toggleRef(false); return; }
      if (e.target && e.target.tagName === "BUTTON" && (e.key === "Enter" || e.key === " ")) return;
      if (answered) { if (e.key === "Enter") { e.preventDefault(); goNext(); } return; }
      if (e.key === "Enter") { if (selected >= 0 && !locked) { e.preventDefault(); grade(); } return; }
      var k = e.key ? e.key.toUpperCase() : "";
      var idx = LETTERS.indexOf(k);
      if (idx < 0) idx = "1234".indexOf(k);
      if (idx >= 0 && idx < buttons.length && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        var b = buttons[idx];
        if (!b.disabled) { b.click(); submit.focus(); }
      }
    };
    function fitAll() { fit(left); fit(right); }
    window.onresize = fitAll;
    fitAll();
    left.tabIndex = -1;
    left.focus({ preventScroll: true });
  }

  /* Shrink the pictures of one column (all by the same factor, down to MIN_SCALE) until the column ends inside the
     window, so the question, its picture, the choices, Submit and the feedback are on screen together. */
  var MIN_SCALE = 0.55;
  function fit(col) {
    var ims = Array.prototype.slice.call(col.querySelectorAll("img"));
    if (!ims.length) return;
    function setScale(s) { ims.forEach(function (im) { im.style.width = Math.round(im.getAttribute("width") * s) + "px"; }); }
    function fits() { return col.getBoundingClientRect().bottom + window.scrollY <= window.innerHeight - 6; }
    setScale(1);
    /* one column (narrow window): the page scrolls anyway, so the pictures keep their size */
    if (window.matchMedia && window.matchMedia("(max-width: 980px)").matches) return;
    if (fits()) return;
    var lo = MIN_SCALE, hi = 1;
    setScale(lo);
    /* it cannot fit (a long worked solution scrolls): keep the pictures at full size */
    if (!fits()) { setScale(1); return; }
    for (var k = 0; k < 9; k++) {
      var mid = (lo + hi) / 2;
      setScale(mid);
      if (fits()) lo = mid; else hi = mid;
    }
    setScale(lo);
  }

  function renderSummary() {
    window.onresize = null;
    document.onkeydown = function (e) { if (refOpen && e.key === "Escape") toggleRef(false); };
    app.innerHTML = "";
    header(null);
    var first = firstCount();
    var s = el("div", "summary");
    var html = "<h2 style='font-size:20px;margin:0 0 6px'>Practice complete</h2>";
    html += "<p>You got <b>" + first + " of " + N + "</b> right on your first try (" + runScore() + "%).";
    if (S.n > 1) html += " Your best so far: <b>" + S.b + "%</b>.";
    html += " This practice is for you: it shows what you know right now, not a grade.</p>";
    var by = {};
    DATA.items.forEach(function (it) { by[it.s] = by[it.s] || [0, 0]; by[it.s][1]++; if (S.f[it.id] === 1) by[it.s][0]++; });
    html += "<p>Your first tries by topic. The topics with the most misses are the ones to study before the midterm.</p>" +
            "<table><tr><th>Topic</th><th>Right on your first try</th></tr>";
    Object.keys(DATA.strands).forEach(function (k) {
      if (!by[k]) return;
      html += "<tr><td>" + DATA.strands[k] + "</td><td>" + by[k][0] + " of " + by[k][1] + "</td></tr>";
    });
    html += "</table>";
    html += "<p>Come back in a few days and try the whole set again: the questions come in a new order. Pulling the same " +
            "ideas from memory after a delay is what makes them stick.</p>";
    s.innerHTML = html;
    app.appendChild(s);
    var c = el("div", "center");
    var again = el("button", "btn secondary", "Try the whole set again");
    again.type = "button";
    again.onclick = function () { S = freshRun(S); save(); renderQuestion(); };
    c.appendChild(again);
    app.appendChild(c);
    if (!API) app.appendChild(el("p", "preview", "Not connected to an LMS: your results stay in this browser."));
  }

  // test hooks for tools/walkthrough.js and tools/layout.js
  window.MCQ = { makeOrder: makeOrder, attempts: function () { return lastAttempts; }, state: function () { return S; },
                lockMs: LOCK_MS };

  if (TEACHER) {
    /* a number is the question's number in the teacher copy and the answer key (DATA.items, grouped by topic) */
    var key = params.item, byNum = DATA.items[(parseInt(key, 10) || 1) - 1], tid = ITEMS[key] ? key : byNum && byNum.id;
    S = freshRun(null);
    renderQuestion(tid || DATA.items[0].id);
  } else {
    S = load();
    if (API) { sSet("cmi.core.exit", "suspend"); sCommit(); }
    if (S.d) renderSummary(); else renderIntro();
  }
})();
