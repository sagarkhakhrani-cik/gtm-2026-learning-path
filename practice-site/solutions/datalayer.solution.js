// Reference solution for the KL.track hooks in js/datalayer.js.
// Copy individual functions across only after you have attempted them yourself.
// Event and parameter names follow the GA4 recommended ecommerce events as documented by Google
// at the time of writing. Verify against the current GA4 developer documentation before client use.

// Helper: convert a site product into a GA4 "items" entry.
function klItem(product, quantity, index) {
  return {
    item_id: product.id,
    item_name: product.name,
    item_category: product.category,
    price: product.price,
    quantity: quantity || 1,
    index: index || 0
  };
}

KL.track = {

  viewItemList: function (products) {
    dataLayer.push({ ecommerce: null }); // clear the previous ecommerce object
    dataLayer.push({
      event: 'view_item_list',
      ecommerce: {
        item_list_id: 'home_featured',
        item_list_name: 'Home featured teas',
        items: products.map(function (p, i) { return klItem(p, 1, i); })
      }
    });
  },

  viewItem: function (product) {
    dataLayer.push({ ecommerce: null });
    dataLayer.push({
      event: 'view_item',
      ecommerce: {
        currency: KL.config.currency,
        value: product.price,
        items: [klItem(product, 1, 0)]
      }
    });
  },

  addToCart: function (product, quantity) {
    dataLayer.push({ ecommerce: null });
    dataLayer.push({
      event: 'add_to_cart',
      ecommerce: {
        currency: KL.config.currency,
        value: Math.round(product.price * quantity * 100) / 100,
        items: [klItem(product, quantity, 0)]
      }
    });
  },

  beginCheckout: function (cart) {
    dataLayer.push({ ecommerce: null });
    dataLayer.push({
      event: 'begin_checkout',
      ecommerce: {
        currency: KL.config.currency,
        value: cart.value,
        items: cart.items.map(function (line, i) { return klItem(line.product, line.quantity, i); })
      }
    });
  },

  purchase: function (order) {
    dataLayer.push({ ecommerce: null });
    dataLayer.push({
      event: 'purchase',
      ecommerce: {
        transaction_id: order.id,
        currency: order.currency,
        value: order.value,
        tax: order.tax,
        shipping: order.shipping,
        items: order.items.map(function (line, i) { return klItem(line.product, line.quantity, i); })
      }
    });
  },

  generateLead: function (topic) {
    dataLayer.push({ event: 'generate_lead', lead_topic: topic });
  },

  newsletterSignup: function (placement) {
    dataLayer.push({ event: 'newsletter_signup', form_placement: placement });
  }
};
