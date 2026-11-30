// Fictional product catalogue for the Kettle & Leaf practice site.
window.KL = window.KL || {};
KL.products = [
  { id: 'KL-ASSAM-100', name: 'Morning Assam', category: 'Black Tea', price: 8.50, color: '#8a4b2a',
    blurb: 'A bold, malty breakfast tea that stands up to milk.',
    brewing: 'Use water just off the boil. Steep for 3 to 4 minutes.' },
  { id: 'KL-SENCHA-050', name: 'Garden Sencha', category: 'Green Tea', price: 11.00, color: '#5f8a3a',
    blurb: 'Fresh, grassy, and bright. A classic everyday green tea.',
    brewing: 'Use cooler water, around 75 degrees Celsius. Steep for 1 to 2 minutes.' },
  { id: 'KL-CHAMO-040', name: 'Quiet Chamomile', category: 'Herbal', price: 6.75, color: '#c9a227',
    blurb: 'Whole chamomile flowers for a calm, caffeine-free evening cup.',
    brewing: 'Use boiling water. Steep for 5 minutes, covered.' },
  { id: 'KL-OOLONG-075', name: 'High Mountain Oolong', category: 'Oolong', price: 14.25, color: '#3f7a78',
    blurb: 'Floral and creamy, rolled by hand. Good for several infusions.',
    brewing: 'Use water at around 90 degrees Celsius. Steep for 2 to 3 minutes.' }
];
KL.findProduct = function (id) {
  for (var i = 0; i < KL.products.length; i++) { if (KL.products[i].id === id) { return KL.products[i]; } }
  return null;
};
