// Kettle & Leaf practice site: storefront behaviour.
// Plain JavaScript, no build step. The cart lives in localStorage, the last order in sessionStorage.
// This file calls the KL.track.* hooks defined in js/datalayer.js. You should not need to edit it.
(function () {
  'use strict';

  var page = document.documentElement.getAttribute('data-page');
  var $ = function (sel) { return document.querySelector(sel); };

  function money(n) {
    try { return new Intl.NumberFormat('en-US', { style: 'currency', currency: KL.config.currency }).format(n); }
    catch (e) { return KL.config.currency + ' ' + Number(n).toFixed(2); }
  }
  function round2(n) { return Math.round(n * 100) / 100; }

  // ---- Cart storage ----
  function readCart() {
    try { return JSON.parse(window.localStorage.getItem('kl_cart')) || []; } catch (e) { return []; }
  }
  function writeCart(lines) {
    try { window.localStorage.setItem('kl_cart', JSON.stringify(lines)); } catch (e) { /* storage unavailable */ }
    paintCartCount();
  }
  function cartDetail() {
    var items = [], value = 0;
    readCart().forEach(function (line) {
      var p = KL.findProduct(line.id);
      if (p) { items.push({ product: p, quantity: line.qty }); value += p.price * line.qty; }
    });
    return { items: items, value: round2(value) };
  }
  function addToCart(id, qty) {
    var product = KL.findProduct(id);
    if (!product) { return; }
    var lines = readCart(), found = false;
    lines.forEach(function (l) { if (l.id === id) { l.qty += qty; found = true; } });
    if (!found) { lines.push({ id: id, qty: qty }); }
    writeCart(lines);
    KL.track.addToCart(product, qty);
    toast(product.name + ' added to cart');
  }
  function paintCartCount() {
    var node = $('#cart-count');
    if (!node) { return; }
    var count = readCart().reduce(function (sum, l) { return sum + l.qty; }, 0);
    node.textContent = count;
  }
  function toast(msg) {
    var t = $('#toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show');
    window.setTimeout(function () { t.classList.remove('show'); }, 2200);
  }

  // ---- Shared header and footer ----
  function nav(href, label, key) {
    return '<a class="nav-link' + (page === key ? ' active' : '') + '" href="' + href + '">' + label + '</a>';
  }
  $('#site-header').innerHTML =
    '<header class="site-header"><div class="container header-row">' +
      '<a class="brand" href="index.html">Kettle &amp; Leaf</a>' +
      '<nav class="main-nav" aria-label="Main">' +
        nav('index.html', 'Shop', 'home') + nav('finder.html', 'Tea finder', 'finder') +
        nav('journal.html', 'Journal', 'journal') + nav('contact.html', 'Contact', 'contact') +
      '</nav>' +
      '<a class="cart-link" id="cart-link" href="cart.html">Cart (<span id="cart-count">0</span>)</a>' +
    '</div></header>';
  $('#site-footer').innerHTML =
    '<footer class="site-footer"><div class="container footer-row">' +
      '<div><strong>Kettle &amp; Leaf</strong><br>A fictional shop for tag management practice.<br>No real orders are placed and nothing is charged.</div>' +
      '<div>' +
        '<a class="footer-link" href="tel:+10000000000">Call us</a>' +
        '<a class="footer-link" href="mailto:hello@kettleandleaf.example">Email us</a>' +
        '<a class="footer-link outbound" href="https://www.example.com/" target="_blank" rel="noopener">Our tea partners (external)</a>' +
        '<a class="footer-link" href="#" id="cookie-settings">Cookie settings</a>' +
      '</div>' +
    '</div></footer>';
  paintCartCount();

  // ---- Product card markup (data attributes are there for click-variable practice) ----
  function card(p) {
    return '<article class="product-card" data-product-id="' + p.id + '">' +
      '<a class="product-thumb" href="product.html?id=' + p.id + '" style="background:' + p.color + '" aria-label="' + p.name + '">' + p.name.charAt(0) + '</a>' +
      '<div class="product-body">' +
        '<span class="product-category">' + p.category + '</span>' +
        '<h3 class="product-title"><a href="product.html?id=' + p.id + '">' + p.name + '</a></h3>' +
        '<p>' + p.blurb + '</p>' +
        '<div class="product-foot">' +
          '<span class="price" data-price="' + p.price.toFixed(2) + '">' + money(p.price) + '</span>' +
          '<button type="button" class="btn add-to-cart" data-product-id="' + p.id + '" data-product-name="' + p.name + '" data-price="' + p.price.toFixed(2) + '">Add to cart</button>' +
        '</div>' +
      '</div></article>';
  }
  document.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('.add-to-cart') : null;
    if (!btn) { return; }
    var qtyField = $('#qty');
    addToCart(btn.getAttribute('data-product-id'), qtyField ? Number(qtyField.value) : 1);
  });

  // ---- Home ----
  if (page === 'home') {
    $('#product-grid').innerHTML = KL.products.map(card).join('');
    KL.track.viewItemList(KL.products);
    $('#newsletter-form').addEventListener('submit', function (e) {
      e.preventDefault(); // handled in JavaScript: the page does not reload
      $('#newsletter-form').hidden = true;
      $('#newsletter-success').hidden = false;
      KL.track.newsletterSignup('home_footer');
    });
  }

  // ---- Product detail ----
  if (page === 'product') {
    var id = new URLSearchParams(window.location.search).get('id');
    var p = KL.findProduct(id) || KL.products[0];
    document.title = p.name + ' | Kettle & Leaf';
    $('#product-detail').innerHTML =
      '<div class="detail-thumb" style="background:' + p.color + '">' + p.name.charAt(0) + '</div>' +
      '<div class="detail-body">' +
        '<nav class="breadcrumb"><a href="index.html">Shop</a> / <span id="breadcrumb-category">' + p.category + '</span></nav>' +
        '<h1 id="product-name">' + p.name + '</h1>' +
        '<p class="sku">SKU: <span id="product-sku">' + p.id + '</span></p>' +
        '<p class="price big" id="product-price" data-price="' + p.price.toFixed(2) + '">' + money(p.price) + '</p>' +
        '<p>' + p.blurb + '</p>' +
        '<label for="qty">Quantity</label> ' +
        '<select id="qty"><option>1</option><option>2</option><option>3</option><option>4</option></select> ' +
        '<button type="button" class="btn add-to-cart" id="add-to-cart" data-product-id="' + p.id + '" data-product-name="' + p.name + '" data-price="' + p.price.toFixed(2) + '">Add to cart</button>' +
        '<div class="tabs">' +
          '<button type="button" class="tab-btn active" data-tab="description">Description</button>' +
          '<button type="button" class="tab-btn" data-tab="brewing">Brewing guide</button>' +
          '<button type="button" class="tab-btn" data-tab="shipping">Shipping</button>' +
        '</div>' +
        '<div class="tab-panel" id="tab-panel">' + p.blurb + '</div>' +
      '</div>';
    var panels = { description: p.blurb, brewing: p.brewing, shipping: 'Orders in this practice shop ship nowhere. In a real shop this tab would list delivery times and costs.' };
    Array.prototype.forEach.call(document.querySelectorAll('.tab-btn'), function (b) {
      b.addEventListener('click', function () {
        Array.prototype.forEach.call(document.querySelectorAll('.tab-btn'), function (x) { x.classList.remove('active'); });
        b.classList.add('active');
        $('#tab-panel').textContent = panels[b.getAttribute('data-tab')];
      });
    });
    KL.track.viewItem(p);
  }

  // ---- Cart ----
  if (page === 'cart') {
    var paintCart = function () {
      var cart = cartDetail();
      if (!cart.items.length) {
        $('#cart-body').innerHTML = '<p>Your cart is empty. <a href="index.html">Browse the teas</a>.</p>';
        return;
      }
      $('#cart-body').innerHTML =
        '<table class="cart-table"><thead><tr><th>Tea</th><th>Price</th><th>Qty</th><th>Total</th><th></th></tr></thead><tbody>' +
        cart.items.map(function (l) {
          return '<tr class="cart-line" data-product-id="' + l.product.id + '"><td>' + l.product.name + '</td><td>' + money(l.product.price) + '</td><td>' + l.quantity +
            '</td><td>' + money(l.product.price * l.quantity) + '</td><td><button type="button" class="link-btn remove-line" data-product-id="' + l.product.id + '">Remove</button></td></tr>';
        }).join('') +
        '</tbody></table>' +
        '<p class="cart-total">Subtotal: <strong id="cart-subtotal">' + money(cart.value) + '</strong></p>' +
        '<a class="btn" id="checkout-button" href="checkout.html">Proceed to checkout</a>';
    };
    paintCart();
    $('#cart-body').addEventListener('click', function (e) {
      if (!e.target.classList.contains('remove-line')) { return; }
      var rid = e.target.getAttribute('data-product-id');
      writeCart(readCart().filter(function (l) { return l.id !== rid; }));
      paintCart();
    });
  }

  // ---- Checkout ----
  if (page === 'checkout') {
    var cart = cartDetail();
    if (!cart.items.length) {
      $('#checkout-body').innerHTML = '<p>Your cart is empty. <a href="index.html">Add a tea first</a>.</p>';
    } else {
      $('#order-summary').innerHTML = cart.items.map(function (l) {
        return '<li>' + l.quantity + ' x ' + l.product.name + ' <span>' + money(l.product.price * l.quantity) + '</span></li>';
      }).join('') + '<li class="sum">Subtotal <span>' + money(cart.value) + '</span></li>';
      KL.track.beginCheckout(cart);
      $('#checkout-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var shipping = Number($('#shipping-method').value);
        var tax = round2(cart.value * 0.08); // flat illustrative rate, not a real tax rule
        var order = {
          id: 'KL-' + Date.now(),
          items: cart.items,
          value: round2(cart.value + shipping + tax),
          shipping: shipping,
          tax: tax,
          currency: KL.config.currency,
          tracked: false
        };
        try { window.sessionStorage.setItem('kl_last_order', JSON.stringify(order)); } catch (err) { /* ignore */ }
        writeCart([]);
        window.location.href = 'thank-you.html';
      });
    }
  }

  // ---- Thank you ----
  if (page === 'purchase') {
    var order = null;
    try { order = JSON.parse(window.sessionStorage.getItem('kl_last_order')); } catch (e) { order = null; }
    if (!order) {
      $('#thanks-body').innerHTML = '<p>No recent order found in this browser tab. <a href="index.html">Start a new order</a>.</p>';
    } else {
      $('#thanks-body').innerHTML =
        '<p>Thank you. Your practice order <strong id="order-id">' + order.id + '</strong> is confirmed.</p>' +
        '<ul class="summary">' + order.items.map(function (l) { return '<li>' + l.quantity + ' x ' + l.product.name + '</li>'; }).join('') + '</ul>' +
        '<p>Shipping: ' + money(order.shipping) + '<br>Tax: ' + money(order.tax) + '<br>Order total: <strong id="order-total" data-value="' + order.value + '">' + money(order.value) + '</strong></p>' +
        '<a class="btn" href="index.html">Continue shopping</a>';
      // The purchase hook runs once per order. Reloading this page does not call it again,
      // which protects against duplicate transactions.
      if (!order.tracked) {
        KL.track.purchase(order);
        order.tracked = true;
        try { window.sessionStorage.setItem('kl_last_order', JSON.stringify(order)); } catch (e2) { /* ignore */ }
      }
    }
  }

  // ---- Contact (AJAX-style: no reload, success message is injected into the DOM) ----
  if (page === 'contact') {
    $('#contact-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var topic = $('#contact-topic').value;
      $('#contact-form').hidden = true;
      var ok = document.createElement('div');
      ok.id = 'contact-success';
      ok.className = 'success';
      ok.textContent = 'Thanks. Your message about "' + topic + '" was received (not really: this is a practice site).';
      $('#contact-wrap').appendChild(ok);
      KL.track.generateLead(topic);
    });
  }

  // ---- Tea finder: a small single-page flow that changes the URL without reloading ----
  if (page === 'finder') {
    var steps = [
      { q: 'When do you usually drink tea?', a: ['Morning', 'Afternoon', 'Evening'] },
      { q: 'How strong do you like it?', a: ['Light', 'Medium', 'Bold'] },
      { q: 'Caffeine?', a: ['Yes please', 'A little', 'None'] }
    ];
    var answers = [];
    var paintStep = function (n) {
      var box = $('#finder-body');
      if (n > steps.length) {
        var pick = answers[2] === 'None' ? KL.products[2] : answers[1] === 'Bold' ? KL.products[0] : answers[1] === 'Light' ? KL.products[1] : KL.products[3];
        box.innerHTML = '<h2 id="finder-result">We recommend: ' + pick.name + '</h2><p>' + pick.blurb + '</p>' +
          '<a class="btn" id="finder-cta" href="product.html?id=' + pick.id + '">View ' + pick.name + '</a> ' +
          '<button type="button" class="link-btn" id="finder-restart">Start again</button>';
        $('#finder-restart').addEventListener('click', function () { answers = []; go(1); });
        return;
      }
      var s = steps[n - 1];
      box.innerHTML = '<p class="step-label">Step ' + n + ' of ' + steps.length + '</p><h2>' + s.q + '</h2>' +
        s.a.map(function (a) { return '<button type="button" class="btn finder-option" data-answer="' + a + '">' + a + '</button>'; }).join(' ');
      Array.prototype.forEach.call(box.querySelectorAll('.finder-option'), function (b) {
        b.addEventListener('click', function () { answers[n - 1] = b.getAttribute('data-answer'); go(n + 1); });
      });
    };
    var go = function (n) {
      // pushState changes the address bar without a page load. GTM sees this as a History Change.
      window.history.pushState({ step: n }, '', n > steps.length ? '?step=result' : '?step=' + n);
      paintStep(n);
    };
    window.addEventListener('popstate', function (e) { paintStep(e.state && e.state.step ? e.state.step : 1); });
    paintStep(1);
  }
})();
