import { test, expect } from '@playwright/test';
import { LoginPage } from '../pageobjects/LoginPage';
import { InventoryPage } from '../pageobjects/InventoryPage';
import { CartPage } from '../pageobjects/CartPage';
import { CheckoutInfoPage } from '../pageobjects/CheckoutPage';
import { CheckoutReviewPage } from '../pageobjects/CheckoutReviewOrderPage';
import { OrderSuccesPage } from '../pageobjects/OrderSuccesPage';
import { Logout } from '../utils/Logout';
import LoginData from '../data/LoginData.json';



 
test('Valid User Order Success, Order Cancel and Remove Product ', async ({page}) => {
 const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutInfo = new CheckoutInfoPage(page);
  const overviewPage = new CheckoutReviewPage(page);
  const ordersuccespage = new OrderSuccesPage(page);
  const logout = new Logout(page)
  

  await loginPage.goto();
  await loginPage.login(LoginData.validUser.username,LoginData.validUser.password);

  await expect(inventoryPage.title).toHaveText('Products');

  await inventoryPage.addBackpackToCart();
  // //Here MiniCart Position is going to validate
// await expect(inventoryPage.headerWithMiniCart).toHaveScreenshot('OriginalPositionOfMiniCart.png')
  await inventoryPage.openCart();

  await cartPage.checkout();

  await checkoutInfo.fillDetails('Shiva', 'Test', '501508');
  await checkoutInfo.continue();

  await overviewPage.finishOrder();

  await ordersuccespage.backToProducts();

  await logout.logout();
});

test('Locked Out User',async ({page})=>{

const loginPage = new LoginPage(page);
  
 const logout = new Logout(page)

  await loginPage.goto();
  await loginPage.login(LoginData.lockedUser.username,LoginData.lockedUser.password);
    await expect(loginPage.loginError).toContainText('Epic sadface: Sorry, this user has been locked out.');

})
test('error User',async ({page})=>{


   const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);

  const logout = new Logout(page)


  await loginPage.goto();
  await loginPage.login(LoginData.errorUser.username,LoginData.errorUser.password);
  await expect(inventoryPage.title).toHaveText('Products');
//Error here Add T shirt to cart does not work.
  await inventoryPage.addTshirtToCart();
    await expect(inventoryPage.minicartbadge).not.toBeVisible();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(cartPage.productsListOnCart).not.toBeVisible();
  await logout.logout()
 

 
})

test('Performance User',async ({page})=>{
//APplication performance will be slower so added "test.slow()" annotation for making sure script will not run into flaky tests.
test.slow()
const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutInfo = new CheckoutInfoPage(page);
  const overviewPage = new CheckoutReviewPage(page);
  const ordersuccespage = new OrderSuccesPage(page);
 
  
 const logout = new Logout(page)

  await loginPage.goto();
  await loginPage.login(LoginData.performanceUser.username,LoginData.performanceUser.password);
   // await expect(loginPage.loginError).toContainText('Epic sadface: Username and password do not match any user in this service');

  await expect(inventoryPage.title).toHaveText('Products');

  await inventoryPage.addBackpackToCart();
  await inventoryPage.openCart();

  await cartPage.checkout();

  await checkoutInfo.fillDetails('Shiva', 'Test', '501508');
  await checkoutInfo.continue();

  await overviewPage.finishOrder();

  await ordersuccespage.backToProducts();

  await logout.logout();

  })
test('Problem User ', async ({page}) => {
 const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutInfo = new CheckoutInfoPage(page);
  const overviewPage = new CheckoutReviewPage(page);
  const ordersuccespage = new OrderSuccesPage(page);
  const logout = new Logout(page)
  

  await loginPage.goto();
  await loginPage.login(LoginData.problemUser.username,LoginData.problemUser.password);

  await expect(inventoryPage.title).toHaveText('Products');

  await inventoryPage.addBackpackToCart();
  await inventoryPage.openCart();

  await cartPage.checkout();

  await checkoutInfo.fillDetails('Shiva', 'Test', '501508');
  await checkoutInfo.continue();
  // Issue here is This Particular User Account unable to enter LastName and Unable to proceed Checkout.
await expect(checkoutInfo.AddressError).toBeVisible()
await expect(checkoutInfo.AddressError).toContainText(/Error: Last Name is required/)


   await logout.logout();
});

test('Visual Error at Mini Cart and Header ', async ({page}) => {
 const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const logout = new Logout(page)
  

  await loginPage.goto();
  await loginPage.login(LoginData.visualUser.username,LoginData.visualUser.password);

  await expect(inventoryPage.title).toHaveText('Products');

  await inventoryPage.addBackpackToCart();
  //Here MiniCart Position is going validate, here is the issue for this user.
  await expect(inventoryPage.headerWithMiniCart).not.toHaveScreenshot('OriginalPositionOfMiniCart.png')
    
  await logout.logout();
});
