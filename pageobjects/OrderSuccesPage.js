export class OrderSuccesPage {
  constructor(page) {
    this.page = page;
    this.backToProductsBtn = page.locator('[data-test="back-to-products"]');
  }

  async backToProducts() {
    await this.backToProductsBtn.click();
  }
}