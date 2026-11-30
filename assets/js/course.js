// Shared page chrome and progress tracking for the GTM 2026 Learning Path.
// Runtime assumptions: a modern evergreen browser; works from file:// or any static server.
// Progress is stored in this browser's localStorage only. Clearing site data resets it.
(function () {
  'use strict';

  var ROOT = document.body.getAttribute('data-root') || '.';
  var COURSE = window.COURSE;

  // Safe storage helpers: localStorage can throw in private windows.
  var store = {
    get: function (k) { try { return window.localStorage.getItem('gtm26:' + k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem('gtm26:' + k, v); } catch (e) { /* ignore */ } },
    del: function (k) { try { window.localStorage.removeItem('gtm26:' + k); } catch (e) { /* ignore */ } }
  };
  window.GTM26 = { store: store, root: ROOT };

  function el(tag, attrs, html) {
    var node = document.createElement(tag);
    if (attrs) { Object.keys(attrs).forEach(function (k) { node.setAttribute(k, attrs[k]); }); }
    if (html != null) { node.innerHTML = html; }
    return node;
  }

  function lessonsDone(n) {
    var mod = COURSE.modules[n - 1];
    var done = 0;
    for (var i = 1; i <= mod.lessons; i++) { if (store.get('m' + n + ':l' + i) === '1') { done++; } }
    return done;
  }
  window.GTM26.lessonsDone = lessonsDone;

  // ---- Top bar and footer ----
  function renderChrome() {
    var page = document.body.getAttribute('data-page') || '';
    var bar = el('header', { 'class': 'topbar' },
      '<div class="topbar-inner">' +
        '<a class="logo" href="' + ROOT + '/index.html"><span class="logo-mark">GT</span><span>GTM 2026 Learning Path</span></a>' +
        '<nav class="topnav">' +
          '<a href="' + ROOT + '/index.html"' + (page === 'home' ? ' class="active"' : '') + '>Learning path</a>' +
          '<a href="' + ROOT + '/resources.html"' + (page === 'resources' ? ' class="active"' : '') + '>Resources</a>' +
        '</nav>' +
      '</div>');
    document.body.insertBefore(bar, document.body.firstChild);

    var foot = el('footer', { 'class': 'footer' },
      '<div class="footer-inner">Training material. Not affiliated with or endorsed by Google, Meta, Braze, or any other vendor named here. ' +
      'All brands in scenarios (Kettle &amp; Leaf, Lumo Fitness, Tavolo, Harborline Insurance, Peakstream, Farely) are fictional. ' +
      'Vendor interfaces change often: confirm steps against current official documentation before client work.</div>');
    document.body.appendChild(foot);
  }

  // ---- Landing page ----
  function renderHome() {
    var list = document.getElementById('path');
    if (!list) { return; }
    var total = 0, done = 0;
    COURSE.modules.forEach(function (m) {
      var d = lessonsDone(m.n);
      total += m.lessons; done += d;
      var pct = Math.round((d / m.lessons) * 100);
      var card = el('article', { 'class': 'course-card' + (d === m.lessons ? ' done' : '') },
        '<div class="course-num">' + (m.n < 10 ? '0' + m.n : m.n) + '</div>' +
        '<div>' +
          '<div class="tags"><span class="tag">' + m.level + '</span><span class="tag time">' + m.time + ' (estimate)</span>' +
          '<span class="tag time">' + m.lessons + ' lessons</span></div>' +
          '<h3><a href="modules/' + m.file + '">' + m.title + '</a></h3>' +
          '<p>' + m.summary + '</p>' +
          '<div class="bar"><span style="width:' + pct + '%"></span></div>' +
          '<div class="small">' + d + ' of ' + m.lessons + ' lessons complete</div>' +
        '</div>' +
        '<div class="course-actions">' +
          '<a class="btn secondary" href="modules/' + m.file + '">' + (d === 0 ? 'Start' : d === m.lessons ? 'Review' : 'Continue') + '</a>' +
        '</div>');
      list.appendChild(card);
    });
    var pctAll = Math.round((done / total) * 100);
    var bar = document.getElementById('overall-bar');
    var txt = document.getElementById('overall-text');
    if (bar) { bar.style.width = pctAll + '%'; }
    if (txt) { txt.textContent = done + ' of ' + total + ' lessons complete (' + pctAll + '%)'; }
    var reset = document.getElementById('reset-progress');
    if (reset) {
      reset.addEventListener('click', function () {
        if (!window.confirm('Reset all lesson progress stored in this browser?')) { return; }
        COURSE.modules.forEach(function (m) {
          for (var i = 1; i <= m.lessons; i++) { store.del('m' + m.n + ':l' + i); }
        });
        window.location.reload();
      });
    }
  }

  // ---- Module page ----
  function renderModule() {
    var n = Number(document.body.getAttribute('data-module'));
    if (!n) { return; }
    var mod = COURSE.modules[n - 1];
    // Build the hero, the two-column layout, and the sidebar around the authored <main class="content">.
    var main = document.querySelector('main.content');
    var layout = el('div', { 'class': 'module-layout' });
    var aside = el('aside', { 'class': 'sidebar' },
      '<div class="side-card"><h4>Progress</h4><div class="bar" style="margin-bottom:6px"><span id="module-bar"></span></div><div class="small" id="module-progress"></div></div>' +
      '<div class="side-card"><h4>Lessons</h4><ul class="outline" id="outline"></ul></div>' +
      '<div class="side-card"><h4>Lab reminder</h4><p class="small" style="margin:0">Labs run on the Kettle &amp; Leaf practice site at <code>http://localhost:8080</code>, served from the <code>practice-site</code> folder (set up in Course 2). Never practise on a client site.</p></div>');
    main.parentNode.insertBefore(layout, main);
    layout.appendChild(aside);
    layout.appendChild(main);
    var hero = el('section', { 'class': 'hero small' },
      '<div class="hero-inner"><p class="eyebrow">Course ' + n + ' of ' + COURSE.modules.length + '</p>' +
      '<h1>' + mod.title + '</h1><p class="lead">' + mod.summary + '</p>' +
      '<div class="hero-meta"><span class="pill">' + mod.level + '</span><span class="pill">' + mod.time + ' (estimate)</span><span class="pill">' + mod.lessons + ' lessons</span></div></div>');
    layout.parentNode.insertBefore(hero, layout);
    main.appendChild(el('div', { 'class': 'panel' }, '<div class="next-row" id="module-nav"></div>'));

    var lessons = Array.prototype.slice.call(document.querySelectorAll('section.lesson'));
    var outline = document.getElementById('outline');
    var barSpan = document.getElementById('module-bar');
    var barText = document.getElementById('module-progress');

    function refresh() {
      var d = lessonsDone(n);
      if (barSpan) { barSpan.style.width = Math.round((d / mod.lessons) * 100) + '%'; }
      if (barText) { barText.textContent = d + ' of ' + mod.lessons + ' lessons complete'; }
    }

    lessons.forEach(function (sec, idx) {
      var i = idx + 1;
      var key = 'm' + n + ':l' + i;
      sec.id = sec.id || 'lesson-' + i;
      var h2 = sec.querySelector('h2');
      var kicker = el('p', { 'class': 'lesson-kicker' }, 'Lesson ' + n + '.' + i);
      sec.insertBefore(kicker, h2);

      var link = el('a', { href: '#' + sec.id }, '<span class="dot"></span><span>' + n + '.' + i + ' ' + h2.textContent + '</span>');
      var li = el('li'); li.appendChild(link);
      if (outline) { outline.appendChild(li); }

      var row = el('div', { 'class': 'complete-row' });
      var btn = el('button', { 'class': 'complete-btn', type: 'button' });
      row.appendChild(btn); sec.appendChild(row);

      function paint() {
        var isDone = store.get(key) === '1';
        btn.textContent = isDone ? 'Completed (click to undo)' : 'Mark lesson as complete';
        btn.classList.toggle('done', isDone);
        link.classList.toggle('done', isDone);
      }
      btn.addEventListener('click', function () {
        if (store.get(key) === '1') { store.del(key); } else { store.set(key, '1'); }
        paint(); refresh();
      });
      paint();
    });
    refresh();

    // Previous / next navigation. Exams live on a separate site and are deliberately not linked here.
    var nav = document.getElementById('module-nav');
    if (nav) {
      var prev = COURSE.modules[n - 2], next = COURSE.modules[n];
      nav.innerHTML =
        '<div>' + (prev ? '<a class="btn ghost" href="' + prev.file + '">Previous: ' + prev.title + '</a>' : '') + '</div>' +
        '<div style="display:flex;gap:12px;flex-wrap:wrap">' +
          (next ? '<a class="btn secondary" href="' + next.file + '">Next: ' + next.title + '</a>'
                : '<a class="btn secondary" href="../index.html">Back to the learning path</a>') +
        '</div>';
    }
  }

  renderChrome();
  renderHome();
  renderModule();
})();
