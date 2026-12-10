import { test, expect } from '@playwright/test';

test('TS-07 - test price-range boundaries', async ({ request }) => {
  const response = await request.get(
    'https://api.practicesoftwaretesting.com/products',
    {
      params: {
        between: 'price,50,100',
      },
    }
  );

  expect(response.ok()).toBe(true);

  const body = await response.json();

  const prices = body.data.map((product: { price: string }) =>
    Number(product.price)
  );

  expect(prices.length).toBeGreaterThan(0);

  // 50 is allowed; values below 50 are excluded.
  expect(prices.every((price: number) => price >= 50)).toBe(true);

  // 100 is allowed; values above 100 are excluded.
  expect(prices.every((price: number) => price <= 100)).toBe(true);
});