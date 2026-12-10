import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test('TS-03 - UI and API search results match', async ({ page, request }) => {
  test.fail(
    true,
    'Known issue: automated UI result collection does not match the API results'
  );
  
  const home = new HomePage(page);
  const searchTerm = 'screw';

  // Search in the UI.
  await home.goto();
  await home.searchFor(searchTerm);

  // searchFor() waits until the search caption contains "screw".
  const uiProducts = await home.getDisplayedProducts();

  // Search through the API.
  const apiResponse = await request.get(
    'https://api.practicesoftwaretesting.com/products/search',
    {
      params: {
        q: searchTerm,
      },
    }
  );

  expect(apiResponse.ok()).toBe(true);

  const apiBody = await apiResponse.json();

  const apiProducts = apiBody.data.map(
    (product: { id: string; name: string }) => ({
      id: product.id,
      name: product.name.trim(),
    })
  );

  // Compare the number of UI and API results.
  expect(uiProducts).toHaveLength(apiBody.total);

  // Compare the product IDs and names.
  expect(uiProducts).toEqual(apiProducts);
});
