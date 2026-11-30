// Lab monitor: a floating panel that lists data layer pushes and mock pixel calls on this page.
// It only READS window.dataLayer (by polling) and never changes it, so it cannot interfere with GTM.
// It complements Tag Assistant; it does not replace it.
(function () {
  'use strict';
  if (!KL.config.showMonitor) { return; }

  var seenDL = 0, seenPP = 0, open = false;

  var btn = document.createElement('button');
  btn.type = 'button'; btn.id = 'kl-monitor-toggle'; btn.className = 'monitor-toggle';
  btn.textContent = 'Lab monitor';
  var panel = document.createElement('div');
  panel.id = 'kl-monitor'; panel.className = 'monitor'; panel.hidden = true;
  panel.innerHTML = '<div class="monitor-head">Lab monitor <span class="monitor-note">data layer pushes and mock pixel calls, newest last</span></div><ol id="kl-monitor-list"></ol>';
  document.body.appendChild(btn); document.body.appendChild(panel);
  btn.addEventListener('click', function () { open = !open; panel.hidden = !open; });

  function safe(obj) {
    try {
      return JSON.stringify(obj, function (k, v) {
        if (v && typeof v === 'object' && v.nodeType) { return '[DOM ' + (v.tagName || 'node') + ']'; }
        if (typeof v === 'function') { return '[function]'; }
        return v;
      }, 1);
    } catch (e) { return '[unserialisable entry]'; }
  }

  function add(kind, obj) {
    var li = document.createElement('li');
    li.className = kind;
    var label = kind === 'pp' ? 'pixelpal' : (obj && obj.event ? obj.event : (obj && obj[0] ? String(obj[0]) : 'data'));
    li.innerHTML = '<b></b><pre></pre>';
    li.querySelector('b').textContent = (kind === 'pp' ? 'Mock pixel: ' : 'dataLayer: ') + label;
    li.querySelector('pre').textContent = safe(obj);
    document.getElementById('kl-monitor-list').appendChild(li);
  }

  window.setInterval(function () {
    var dl = window.dataLayer || [];
    for (; seenDL < dl.length; seenDL++) { add('dl', dl[seenDL]); }
    var pp = window.__pixelpalCalls || [];
    for (; seenPP < pp.length; seenPP++) { add('pp', pp[seenPP]); }
    btn.textContent = 'Lab monitor (' + (seenDL + seenPP) + ')';
  }, 500);
})();
