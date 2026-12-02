import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PRODUCTS,
  WHATSAPP_NUMBER,
  buildWhatsAppBagUrl,
  buildWhatsAppGeneralUrl,
  buildWhatsAppProductUrl,
  calculateBagTotals,
  filterProducts,
  formatNaira,
} from './catalog';

test('formatNaira formats Nigerian Naira amounts cleanly', () => {
  assert.equal(formatNaira(15000), '₦15,000');
  assert.equal(formatNaira(3500), '₦3,500');
  assert.equal(formatNaira(0), '₦0');
});

test('filterProducts filters by category and search query case-insensitively', () => {
  const abayas = filterProducts(PRODUCTS, 'Abayas', '');
  assert.equal(abayas.length, 2);
  assert.ok(abayas.every((item) => item.category === 'Abayas'));

  const maroonSearch = filterProducts(PRODUCTS, 'All', 'maroon');
  assert.equal(maroonSearch.length, 1);
  assert.equal(maroonSearch[0]?.id, 'flowing-maroon-abaya');

  const emptySearch = filterProducts(PRODUCTS, 'Jalabs', 'nonexistent-fabric');
  assert.equal(emptySearch.length, 0);
});

test('buildWhatsAppProductUrl generates valid wa.me URL with product name and Naira price', () => {
  const product = PRODUCTS[0];
  const url = buildWhatsAppProductUrl(product, '54');

  assert.ok(url.startsWith(`https://wa.me/${WHATSAPP_NUMBER}?text=`));
  const decoded = decodeURIComponent(url.split('?text=')[1] ?? '');
  assert.ok(decoded.includes(product.name));
  assert.ok(decoded.includes('₦15,000'));
  assert.ok(decoded.includes('Size: 54'));
});

test('buildWhatsAppBagUrl summarizes multiple items and subtotal', () => {
  const items = [
    { product: PRODUCTS[0], quantity: 2, size: '54' },
    { product: PRODUCTS[3], quantity: 1, size: 'One Size (180x75cm)' },
  ];

  const totals = calculateBagTotals(items);
  assert.equal(totals.totalItems, 3);
  assert.equal(totals.subtotal, 33500);

  const url = buildWhatsAppBagUrl(items);
  const decoded = decodeURIComponent(url.split('?text=')[1] ?? '');
  assert.ok(decoded.includes('Flowing Maroon Abaya'));
  assert.ok(decoded.includes('Silk Blend Mauve Hijab'));
  assert.ok(decoded.includes('₦33,500'));
});

test('buildWhatsAppGeneralUrl falls back cleanly', () => {
  const url = buildWhatsAppGeneralUrl('bulk orders');
  const decoded = decodeURIComponent(url.split('?text=')[1] ?? '');
  assert.ok(url.startsWith(`https://wa.me/${WHATSAPP_NUMBER}?text=`));
  assert.ok(decoded.includes('bulk orders'));
});
