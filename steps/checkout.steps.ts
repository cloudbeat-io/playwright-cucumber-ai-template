import { Then, When } from '@cucumber/cucumber';
import { expect } from 'playwright/test';
import { CbWorld } from '../support/world';
import { testCard } from '../support/config';
import { CheckoutPage } from '../pages/CheckoutPage';
import { OrderConfirmationPage } from '../pages/OrderConfirmationPage';

When('I go to checkout', async function (this: CbWorld) {
    await new CheckoutPage(this.page).open();
});

When('I check out with name {string}, address {string} and the test card', async function (this: CbWorld, name: string, address: string) {
    const checkout = new CheckoutPage(this.page);
    await checkout.open();
    await checkout.placeOrder({ name, address, card: testCard });
});

When('I check out with name {string}, address {string} and card {string}', async function (this: CbWorld, name: string, address: string, card: string) {
    const checkout = new CheckoutPage(this.page);
    await checkout.open();
    await checkout.placeOrder({ name, address, card });
});

Then('the order is confirmed with an order number', async function (this: CbWorld) {
    const confirmation = new OrderConfirmationPage(this.page);
    await expect(confirmation.confirmation).toContainText('is placed');
    expect(await confirmation.getOrderNumber()).toMatch(/^[0-9A-F]{10}$/);
    await expect(this.page).toHaveURL(new RegExp(`/order/${await confirmation.getOrderNumber()}$`));
});

Then('the checkout error {string} is shown', async function (this: CbWorld, message: string) {
    const checkout = new CheckoutPage(this.page);
    await expect(checkout.errorMessage).toHaveText(message);
    await expect(checkout.placeOrderButton).toBeVisible();
});
