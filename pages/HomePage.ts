import { Locator, Page, expect } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly searchCaption: Locator; //
  readonly productNames: Locator; //
  readonly productLinks: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.locator('[data-test="search-query"]');
    this.searchButton = page.locator('[data-test="search-submit"]');
    this.searchCaption = page.locator('[data-test="search-caption"]');
    this.productNames = page.locator('[data-test="product-name"]');
    this.productLinks = page.locator('a[href^="/product/"]');

  }

  async goto() {
    await this.page.goto('https://practicesoftwaretesting.com/' );
  }

  async searchFor(term: string) {
    await this.searchInput.fill(term);
    await this.searchButton.click();
  }

  getProductsNotMatching(term: string): Locator {
    return this.productNames.filter({
      hasNotText: term,
    });
  }

  async selectCategory(category: string) {
  await this.page.getByLabel(category, { exact: true }).check();
  }

  async getDisplayedProducts() {
  const names = await this.productNames.allTextContents();
  const links = await this.productLinks.evaluateAll((elements) =>
    elements.map((element) => element.getAttribute('href'))
  );

  return names.map((name, index) => ({
    id: links[index]?.split('/').pop(),
    name: name.trim(),
  }));
 }

  async openProduct(productName: string) {
    const product = this.productNames
      .filter({ hasText: productName })
      .first();

    await expect(product).toBeVisible();
    await product.click();
  }
}