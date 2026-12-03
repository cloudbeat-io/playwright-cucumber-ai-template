import { Given, Then, When } from '@cucumber/cucumber';
import { expect } from 'playwright/test';
import { CbWorld } from '../support/world';
import { customer } from '../support/config';
import { HeaderComponent } from '../pages/components/HeaderComponent';
import { SignInPage } from '../pages/SignInPage';

Given('I open the sign-in page', async function (this: CbWorld) {
    await new SignInPage(this.page).open();
});

Given('I am signed in', async function (this: CbWorld) {
    const signInPage = new SignInPage(this.page);
    await signInPage.open();
    await signInPage.signIn(customer.email, customer.password);
    await expect(new HeaderComponent(this.page).greeting).toBeVisible();
});

When('I sign in as the demo customer', async function (this: CbWorld) {
    const signInPage = await new HeaderComponent(this.page).openSignIn();
    await signInPage.signIn(customer.email, customer.password);
});

When('I sign in as {string} with password {string}', async function (this: CbWorld, email: string, password: string) {
    await new SignInPage(this.page).signIn(email, password);
});

When('I sign out', async function (this: CbWorld) {
    await new HeaderComponent(this.page).signOut();
});

Then('I am greeted as {string}', async function (this: CbWorld, greeting: string) {
    await expect(new HeaderComponent(this.page).greeting).toHaveText(greeting);
});

Then('I am signed out', async function (this: CbWorld) {
    const header = new HeaderComponent(this.page);
    await expect(header.signInLink).toBeVisible();
    await expect(header.greeting).toBeHidden();
});

Then('the sign-in error {string} is shown', async function (this: CbWorld, message: string) {
    await expect(new SignInPage(this.page).errorMessage).toHaveText(message);
});
