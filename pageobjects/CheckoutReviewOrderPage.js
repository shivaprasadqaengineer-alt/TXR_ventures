export class CheckoutReviewPage {
  constructor(page) {
    this.page = page;
    this.finishBtn = page.locator('[data-test="finish"]');
  }

  async finishOrder() {
    await this.finishBtn.click();
  }
}