import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_ESTATE_SALES,
  STORE_ITEMS,
  calculateCartSummary,
  filterEstateSales,
  filterStoreItems,
  validateConsultationInput,
  validateEmail,
} from './catalog';

test('filterEstateSales returns all or filtered status sets', () => {
  const all = filterEstateSales(INITIAL_ESTATE_SALES, 'all');
  assert.equal(all.length, INITIAL_ESTATE_SALES.length);

  const upcoming = filterEstateSales(INITIAL_ESTATE_SALES, 'upcoming');
  assert.ok(upcoming.length >= 2);
  assert.ok(upcoming.every((s) => s.status === 'upcoming'));

  const past = filterEstateSales(INITIAL_ESTATE_SALES, 'past');
  assert.equal(past.length, 1);
  assert.equal(past[0].id, 'sale-phelps-grove');
});

test('filterStoreItems filters by category, search query, and sorts prices', () => {
  const porcelain = filterStoreItems(STORE_ITEMS, 'Porcelain & Silver', '', 'price-asc');
  assert.ok(porcelain.length >= 2);
  assert.ok(porcelain.every((i) => i.category === 'Porcelain & Silver'));
  for (let i = 1; i < porcelain.length; i++) {
    assert.ok(porcelain[i].price >= porcelain[i - 1].price);
  }

  const chandelierSearch = filterStoreItems(STORE_ITEMS, 'All', 'chandelier', 'price-desc');
  assert.equal(chandelierSearch.length, 3);
  assert.ok(chandelierSearch[0].price >= chandelierSearch[1].price);

  const allUrls = [
    ...INITIAL_ESTATE_SALES.map((s) => s.imageUrl),
    ...STORE_ITEMS.map((i) => i.imageUrl),
  ];
  assert.equal(new Set(allUrls).size, allUrls.length);
  assert.ok(allUrls.every((u) => !u.includes('/art_')));
});

test('calculateCartSummary computes subtotal, Springfield delivery threshold, tax, and total', () => {
  const teacup = STORE_ITEMS.find((i) => i.id === 'item-sevres-teacup')!;
  const armoire = STORE_ITEMS.find((i) => i.id === 'item-carved-armoire')!;

  const belowThresholdDelivery = calculateCartSummary(
    [{ item: teacup, quantity: 1 }],
    'delivery'
  );
  assert.equal(belowThresholdDelivery.subtotal, 285);
  assert.equal(belowThresholdDelivery.deliveryFee, 45);
  assert.equal(belowThresholdDelivery.itemCount, 1);
  assert.ok(belowThresholdDelivery.total > 285 + 45);

  const pickup = calculateCartSummary([{ item: teacup, quantity: 1 }], 'pickup');
  assert.equal(pickup.deliveryFee, 0);

  const freeDelivery = calculateCartSummary([{ item: armoire, quantity: 1 }], 'delivery');
  assert.equal(freeDelivery.deliveryFee, 0);
});

test('validateEmail and validateConsultationInput enforce clean input checks', () => {
  assert.equal(validateEmail('cessi@example.com'), true);
  assert.equal(validateEmail('not-an-email'), false);
  assert.equal(validateEmail(''), false);

  assert.notEqual(
    validateConsultationInput({
      fullName: '',
      email: 'jane@example.com',
      selectedServices: ['Downsizing & Senior Move Coordination'],
    }),
    null
  );

  assert.notEqual(
    validateConsultationInput({
      fullName: 'Jane Doe',
      email: 'bad-email',
      selectedServices: ['Downsizing & Senior Move Coordination'],
    }),
    null
  );

  assert.notEqual(
    validateConsultationInput({
      fullName: 'Jane Doe',
      email: 'jane@example.com',
      selectedServices: [],
    }),
    null
  );

  assert.equal(
    validateConsultationInput({
      fullName: 'Jane Doe',
      email: 'jane@example.com',
      selectedServices: ['Downsizing & Senior Move Coordination'],
    }),
    null
  );
});
