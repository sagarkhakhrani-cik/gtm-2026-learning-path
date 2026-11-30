// Kettle & Leaf practice site: a deliberately simple cookie banner for Course 8.
// It is a teaching aid, NOT a compliant consent management platform. Real projects need a
// proper CMP and a review by the client's legal or privacy owner.
(function () {
  'use strict';
  if (!KL.config.consentMode) {
    var link = document.getElementById('cookie-settings');
    if (link) { link.addEventListener('click', function (e) { e.preventDefault(); window.alert('Consent mode is off. Set consentMode: true in js/gtm-config.js (Course 8).'); }); }
    return;
  }

  function saved() { try { return JSON.parse(window.localStorage.getItem('kl_consent')); } catch (e) { return null; } }

  function apply(choice) {
    try { window.localStorage.setItem('kl_consent', JSON.stringify(choice)); } catch (e) { /* ignore */ }
    // 1. Tell Google tags and GTM about the new consent state.
    gtag('consent', 'update', {
      analytics_storage: choice.analytics ? 'granted' : 'denied',
      ad_storage: choice.ads ? 'granted' : 'denied',
      ad_user_data: choice.ads ? 'granted' : 'denied',
      ad_personalization: choice.ads ? 'granted' : 'denied'
    });
    // 2. Push a plain event so you can build a Custom Event trigger on it.
    dataLayer.push({
      event: 'consent_choice',
      consent_analytics: choice.analytics ? 'granted' : 'denied',
      consent_ads: choice.ads ? 'granted' : 'denied'
    });
    hide();
  }

  function hide() { var b = document.getElementById('consent-banner'); if (b) { b.parentNode.removeChild(b); } }

  function show() {
    hide();
    var b = document.createElement('div');
    b.id = 'consent-banner';
    b.className = 'consent-banner';
    b.innerHTML =
      '<p><strong>Cookies on Kettle &amp; Leaf</strong><br>We would like to use analytics and advertising cookies. This is a practice banner.</p>' +
      '<div class="consent-actions">' +
        '<button type="button" class="btn" id="consent-accept">Accept all</button>' +
        '<button type="button" class="btn alt" id="consent-analytics">Analytics only</button>' +
        '<button type="button" class="btn alt" id="consent-reject">Reject all</button>' +
      '</div>';
    document.body.appendChild(b);
    document.getElementById('consent-accept').addEventListener('click', function () { apply({ analytics: true, ads: true }); });
    document.getElementById('consent-analytics').addEventListener('click', function () { apply({ analytics: true, ads: false }); });
    document.getElementById('consent-reject').addEventListener('click', function () { apply({ analytics: false, ads: false }); });
  }

  if (!saved()) { show(); }
  var settings = document.getElementById('cookie-settings');
  if (settings) { settings.addEventListener('click', function (e) { e.preventDefault(); show(); }); }
})();
