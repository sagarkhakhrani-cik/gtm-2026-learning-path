// Kettle & Leaf practice site: lab configuration.
// This is the ONLY file you need to edit to connect the site to your own training container.
// Never commit a client container ID here. Use a container created for training.
window.KL = window.KL || {};
KL.config = {
  // Course 2: replace with the ID of YOUR training container, for example 'GTM-AB12CDE'.
  // While this still reads 'GTM-XXXXXXX' the loader does nothing and logs a console warning.
  containerId: 'GTM-XXXXXXX',

  // Course 8: set to true to make the site send a "denied" consent default before GTM loads
  // and to show the cookie banner.
  consentMode: false,

  // Currency used for prices and for the data layer. ISO 4217 code.
  currency: 'USD',

  // Shows the floating "Lab monitor" button that lists data layer pushes and mock pixel calls.
  showMonitor: true
};
