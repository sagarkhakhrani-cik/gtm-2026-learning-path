// Kettle & Leaf practice site: data layer (STARTER VERSION).
//
// This file runs in the <head> BEFORE the GTM loader, so anything pushed here is available
// to tags that fire on the very first GTM event.
//
// What is already done for you:
//   1. The data layer array is declared.
//   2. Optional consent defaults are set (Course 8).
//   3. Page-level metadata is pushed.
//
// What YOU implement during the course (search for "TODO"):
//   The KL.track.* functions below are called by the site at the right moments
//   (see js/site.js) but currently only log to the console. You will replace each
//   console line with a dataLayer.push(). A finished reference is in
//   solutions/datalayer.solution.js. Try first, compare after.

window.dataLayer = window.dataLayer || [];

// gtag helper. It must push the "arguments" object, not an array, for consent commands to work.
function gtag() { dataLayer.push(arguments); }

// ---- Consent defaults (Course 8) ----
(function () {
  if (!KL.config.consentMode) { return; }
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    wait_for_update: 500
  });
  // If the visitor already chose on an earlier page, restore that choice straight away.
  var saved = null;
  try { saved = JSON.parse(window.localStorage.getItem('kl_consent')); } catch (e) { saved = null; }
  if (saved) {
    gtag('consent', 'update', {
      analytics_storage: saved.analytics ? 'granted' : 'denied',
      ad_storage: saved.ads ? 'granted' : 'denied',
      ad_user_data: saved.ads ? 'granted' : 'denied',
      ad_personalization: saved.ads ? 'granted' : 'denied'
    });
  }
})();

// ---- Page metadata: available before any tag fires ----
dataLayer.push({
  page_type: document.documentElement.getAttribute('data-page') || 'other',
  site_environment: 'local',
  site_currency: KL.config.currency
});

// ---- Tracking hooks called by js/site.js ----
KL.track = {

  // Called on the home page with the array of products shown in the grid.
  viewItemList: function (products) {
    // TODO (Course 5): push a GA4 "view_item_list" ecommerce event.
    console.info('[KL hook] viewItemList', products);
  },

  // Called on the product page with the product being viewed.
  viewItem: function (product) {
    // TODO (Course 3): push { event: 'view_item', ... } with an ecommerce object.
    console.info('[KL hook] viewItem', product);
  },

  // Called when a visitor adds a product to the cart.
  addToCart: function (product, quantity) {
    // TODO (Course 3): push { event: 'add_to_cart', ... }.
    console.info('[KL hook] addToCart', product, quantity);
  },

  // Called when the checkout page loads with a non-empty cart.
  // cart = { items: [{ product, quantity }], value }
  beginCheckout: function (cart) {
    // TODO (Course 5): push "begin_checkout".
    console.info('[KL hook] beginCheckout', cart);
  },

  // Called once per order on the thank-you page.
  // order = { id, items: [{ product, quantity }], value, shipping, tax, currency }
  purchase: function (order) {
    // TODO (Course 5): push "purchase" with transaction_id, value, tax, shipping, currency, items.
    console.info('[KL hook] purchase', order);
  },

  // Called when the contact form is submitted successfully (no page reload happens).
  generateLead: function (topic) {
    // TODO (Course 4): push { event: 'generate_lead', lead_topic: topic }.
    console.info('[KL hook] generateLead', topic);
  },

  // Called when the newsletter form on the home page is submitted.
  newsletterSignup: function (placement) {
    // TODO (Course 4): push { event: 'newsletter_signup', form_placement: placement }.
    console.info('[KL hook] newsletterSignup', placement);
  }
};
