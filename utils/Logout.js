export class Logout {
  constructor(page) {
    this.page = page;
    this.menuBtn = page.getByRole('button', { name: 'Open Menu' });
    this.logoutLink = page.locator('[data-test="logout-sidebar-link"]');
  }

  async logout() {
    await this.menuBtn.click();
    await this.logoutLink.click();
  }
}