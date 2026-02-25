export class InventoryPage {
  constructor(page) {
    this.page = page;
    this.title = page.locator('[data-test="title"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.minicartbadge =page.locator('[data-test="shopping-cart-badge"]')
    this.headerWithMiniCart = page.locator('div[class="header_label"]')
  }

  async addBackpackToCart() {
    await this.page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  }

  async addBikeLightToCart() {
    await this.page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
  }
  async addTshirtToCart(){
 await this.page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click();
 

  };
 

  
  

  async openCart() {
    await this.cartLink.click();
  }
}