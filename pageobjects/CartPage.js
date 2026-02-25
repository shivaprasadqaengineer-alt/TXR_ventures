export class CartPage {
  constructor(page) {
    this.page = page;
    this.checkoutBtn = page.locator('[data-test="checkout"]');
    this.continueShoppingBtn = page.locator('[data-test="continue-shopping"]');
    this.productsListOnCart = page.locator('[data-test="inventory-item"]')
  }

  async removeBikeLight() {
    await this.page.locator('[data-test="remove-sauce-labs-bike-light"]').click();
  }

  async checkout() {
    await this.checkoutBtn.click();
  }

  async continueShopping() {
    await this.continueShoppingBtn.click();
  }
}