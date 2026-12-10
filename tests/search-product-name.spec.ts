import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test('TS-01 - search results show matching products/excludes every other products', async ({ page }) => {
  const home = new HomePage(page);
  const term = 'hammer';

  await home.goto();
  await home.searchFor(term);

  await expect(home.searchCaption).toContainText(term);
  await expect(home.getProductsNotMatching(term)).toHaveCount(0);
  await expect(home.productNames.first()).toBeVisible();
});