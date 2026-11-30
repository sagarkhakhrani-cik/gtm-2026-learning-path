// Loads Google Tag Manager using the container ID from gtm-config.js.
//
// This is the same logic as the standard <head> container snippet that GTM shows under
// Admin > Install Google Tag Manager. It lives in one file so that all eight pages stay in sync,
// the way a CMS template or layout file would on a real website.
// On a real project, always copy the snippet from your own container rather than from a course.
//
// Not included here: the <noscript> iframe that GTM asks you to place after the opening <body> tag.
// It only matters for visitors with JavaScript disabled and cannot be injected by script.
(function (w, d, s, l, i) {
  if (!i || i === 'GTM-XXXXXXX') {
    if (w.console) { console.warn('[Kettle & Leaf] GTM is not installed yet. Set KL.config.containerId in js/gtm-config.js.'); }
    return;
  }
  w[l] = w[l] || [];
  w[l].push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
  var f = d.getElementsByTagName(s)[0],
      j = d.createElement(s),
      dl = l !== 'dataLayer' ? '&l=' + l : '';
  j.async = true;
  j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
  f.parentNode.insertBefore(j, f);
})(window, document, 'script', 'dataLayer', (window.KL && KL.config && KL.config.containerId));
