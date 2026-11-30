// PixelPal: a FICTIONAL advertising pixel used only in this course.
// It behaves like a typical vendor pixel library (a global function with a command queue)
// but sends nothing over the network. Calls are stored in window.__pixelpalCalls, printed to
// the console, and shown in the Lab monitor.
//
// Supported commands:
//   pixelpal('init', 'PP-12345');
//   pixelpal('track', 'PageView');
//   pixelpal('track', 'Purchase', { value: 19.5, currency: 'USD', order_id: 'KL-1' });
(function (w) {
  'use strict';
  var queued = (w.pixelpal && w.pixelpal.q) ? w.pixelpal.q : [];
  var state = { id: null };
  w.__pixelpalCalls = w.__pixelpalCalls || [];

  function run(args) {
    var cmd = args[0];
    if (cmd === 'init') {
      state.id = args[1];
    } else if (cmd === 'track') {
      if (!state.id) { console.warn('[PixelPal] track called before init. A real pixel would drop this event.'); }
    } else {
      console.warn('[PixelPal] unknown command:', cmd);
    }
    var record = { command: cmd, name: args[1], params: args[2] || null, pixel_id: state.id, time: new Date().toISOString() };
    w.__pixelpalCalls.push(record);
    console.info('[PixelPal]', record);
  }

  // Replace the stub with the real function, then replay anything queued before the library loaded.
  w.pixelpal = function () { run(arguments); };
  w.pixelpal.loaded = true;
  for (var i = 0; i < queued.length; i++) { run(queued[i]); }
})(window);
