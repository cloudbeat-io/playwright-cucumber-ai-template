import { Given, Then, When } from '@cucumber/cucumber';
import { expect } from 'playwright/test';
import { CbWorld } from '../support/world';
import { baseUrl } from '../support/config';
import { checkAnswer } from '../support/navigation';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { ShopPage } from '../pages/ShopPage';

When('I open the home page', async function (this: CbWorld) {
    await new HomePage(this.page).open();
});

Given('I open the shop', async function (this: CbWorld) {
    await new ShopPage(this.page).open();
});

Given('I open the roast page {string}', async function (this: CbWorld, slug: string) {
    await new ProductPage(this.page).open(slug);
});

When('I open the roast {string}', async function (this: CbWorld, name: string) {
    await new ShopPage(this.page).openRoast(name);
});

Then('the home page heading is {string}', async function (this: CbWorld, heading: string) {
    expect(await new HomePage(this.page).getHeading()).toBe(heading);
});

Then('{int} roasts are featured', async function (this: CbWorld, count: number) {
    await expect(new HomePage(this.page).featuredRoasts).toHaveCount(count);
});

Then('{int} roasts are listed', async function (this: CbWorld, count: number) {
    await expect(new ShopPage(this.page).roastCards).toHaveCount(count);
});

Then('the roast page shows {string} at {string}', async function (this: CbWorld, name: string, price: string) {
    const product = new ProductPage(this.page);
    await expect(product.name).toHaveText(name);
    await expect(product.priceLine).toContainText(price);
});

// The estimate appears after a short delay; a customer wouldn't wait longer than 5 seconds for it.
Then('the delivery estimate {string} is shown', async function (this: CbWorld, text: string) {
    await expect(new ProductPage(this.page).deliveryEstimate).toHaveText(text, { timeout: 5000 });
});

When('I ask the product API for the roasts', async function (this: CbWorld) {
    const response = await this.page.request.get(`${baseUrl}/api/products`);
    checkAnswer(response.status(), response.statusText(), '/api/products');
    this.remembered.products = await response.json();
});

Then('the API lists {int} roasts, each with a price', async function (this: CbWorld, count: number) {
    const products = this.remembered.products as { name: string; price: number }[];
    expect(products).toHaveLength(count);
    for (const product of products) {
        expect(product.price, `price of ${product.name}`).toBeGreaterThan(0);
    }
});
