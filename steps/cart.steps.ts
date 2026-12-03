import { Given, Then, When } from '@cucumber/cucumber';
import { expect } from 'playwright/test';
import { CbWorld } from '../support/world';
import { CartPage } from '../pages/CartPage';
import { HeaderComponent } from '../pages/components/HeaderComponent';
import { ProductPage } from '../pages/ProductPage';
import { SignInPage } from '../pages/SignInPage';

When(/^I add (\d+) bags? to the cart$/, async function (this: CbWorld, bags: string) {
    await new ProductPage(this.page).addToCart(Number(bags));
});

Given(/^I add (\d+) bags? of "([^"]*)" to the cart$/, async function (this: CbWorld, bags: string, slug: string) {
    const product = new ProductPage(this.page);
    await product.open(slug);
    await product.addToCart(Number(bags));
});

When('I open the cart', async function (this: CbWorld) {
    await new HeaderComponent(this.page).openCart();
});

When('I click Keep Shopping', async function (this: CbWorld) {
    await new CartPage(this.page).keepShopping();
});

When('I click Checkout', async function (this: CbWorld) {
    await new CartPage(this.page).checkout();
});

Then('the cart badge shows {int}', async function (this: CbWorld, bags: number) {
    await expect(new HeaderComponent(this.page).cartCount).toHaveText(String(bags));
});

Then('the cart contains {string}', async function (this: CbWorld, line: string) {
    await expect(new CartPage(this.page).lines.filter({ hasText: line })).toHaveCount(1);
});

Then('the cart total is {string}', async function (this: CbWorld, total: string) {
    await expect(new CartPage(this.page).total).toHaveText(total);
});

Then('the cart is empty', async function (this: CbWorld) {
    await expect(this.page).toHaveURL(/\/cart$/);
    await expect(new CartPage(this.page).emptyMessage).toBeVisible();
});

Then('I am asked to sign in', async function (this: CbWorld) {
    await expect(this.page).toHaveURL(/\/login\?next=(%2F|\/)checkout$/);
    await expect(new SignInPage(this.page).signInButton).toBeVisible();
});
