/* scorm.js: a minimal SCORM 1.2 run-time wrapper.
 *
 * The score is 0 to 100 (the first try at every graded answer), written to
 * cmi.core.score.raw. A retake never lowers it: the best score is kept.
 * lesson_status becomes "completed" on the results screen. There is no
 * mastery score.
 *
 * With no LMS the activity still runs (the web version, or index.html
 * opened from disk): nothing is reported, and progress is kept in this
 * browser's localStorage instead.
 */

var SCORM = (function () {
  var api = null, connected = false, finished = false;
  var started = Date.now();
  var KEY = 'irnmr-state';

  function findAPI(win, depth) {
    while (win && depth-- > 0) {
      if (win.API) return win.API;
      if (win.parent === win) break;
      win = win.parent;
    }
    return null;
  }

  function init() {
    try {
      api = findAPI(window, 12);
      if (!api && window.opener && !window.opener.closed) api = findAPI(window.opener, 12);
    } catch (e) { api = null; }
    if (!api) return false;
    try {
      connected = api.LMSInitialize('') === 'true';
      if (connected) {
        var status = api.LMSGetValue('cmi.core.lesson_status');
        if (!status || status === 'not attempted') {
          api.LMSSetValue('cmi.core.lesson_status', 'incomplete');
          api.LMSCommit('');
        }
        api.LMSSetValue('cmi.core.exit', 'suspend');
      }
    } catch (e) { connected = false; }
    return connected;
  }

  function get(key) {
    if (!connected) return '';
    try { return api.LMSGetValue(key) || ''; } catch (e) { return ''; }
  }

  function set(key, value) {
    if (!connected) return false;
    try { return api.LMSSetValue(key, String(value)) === 'true'; } catch (e) { return false; }
  }

  function commit() {
    if (!connected) return false;
    try { return api.LMSCommit('') === 'true'; } catch (e) { return false; }
  }

  function sessionTime() {
    var total = Math.floor((Date.now() - started) / 1000);
    function pad(n) { return (n < 10 ? '0' : '') + n; }
    return pad(Math.floor(total / 3600)) + ':' + pad(Math.floor(total % 3600 / 60)) + ':' + pad(total % 60) + '.00';
  }

  /* Inside the LMS, progress lives ONLY in cmi.suspend_data, which belongs to
     one learner's one attempt; localStorage belongs to the browser, and on a
     shared Chromebook it would hand one student another's progress. */
  function saveState(obj) {
    var json;
    try { json = JSON.stringify(obj); } catch (e) { return false; }
    if (json.length > 4000) return false;
    if (!connected) {
      try { localStorage.setItem(KEY, json); } catch (e) { /* private mode */ }
      return false;
    }
    var ok = set('cmi.suspend_data', json);
    commit();
    return ok;
  }

  function loadState() {
    var json = '';
    if (connected) json = get('cmi.suspend_data');
    else {
      try { json = localStorage.getItem(KEY) || ''; } catch (e) { json = ''; }
    }
    if (!json) return null;
    try { return JSON.parse(json); } catch (e) { return null; }
  }

  /* the score the LMS already holds, for a new attempt with no suspend_data */
  function priorScore() {
    var v = parseFloat(get('cmi.core.score.raw'));
    return isNaN(v) ? null : v;
  }

  function report(score) {
    if (!connected) return false;
    var prior = priorScore();
    var best = prior == null ? score : Math.max(prior, score);
    set('cmi.core.score.min', '0');
    set('cmi.core.score.max', '100');
    set('cmi.core.score.raw', String(Math.round(best)));
    commit();
    return true;
  }

  function markComplete() {
    if (!connected) return false;
    set('cmi.core.lesson_status', 'completed');
    commit();
    return true;
  }

  function finish() {
    if (!connected || finished) return;
    finished = true;
    set('cmi.core.session_time', sessionTime());
    commit();
    try { api.LMSFinish(''); } catch (e) { /* the LMS already took the API down */ }
  }

  window.addEventListener('beforeunload', finish);
  window.addEventListener('pagehide', finish);

  return {
    init: init, isConnected: function () { return connected; },
    saveState: saveState, loadState: loadState, report: report, priorScore: priorScore,
    markComplete: markComplete, finish: finish
  };
})();
