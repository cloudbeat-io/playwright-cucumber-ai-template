import { Locator, Page } from 'playwright';
import { openPath } from '../support/navigation';

/**
 * "Sign in" page (`/login`, with `?next=<path>` when another page sent the customer here): Email and Password
 * fields, a "Sign in" button, and a hint with the demo password. A refused sign-in shows the page again with an
 * error above the form and the email kept.
 */
export class SignInPage {
    static readonly path = '/login';

    /** "Email" field, first field of the form. */
    readonly emailInput: Locator;
    /** "Password" field, below Email. */
    readonly passwordInput: Locator;
    /** "Sign in" button at the bottom of the form. */
    readonly signInButton: Locator;
    /**
     * Error box above the form after a refused sign-in, e.g. "Incorrect email or password.",
     * "This account is locked. Contact support." or "Enter your email and password."
     */
    readonly errorMessage: Locator;

    constructor(private readonly page: Page) {
        this.emailInput = page.getByLabel('Email');
        this.passwordInput = page.getByLabel('Password');
        this.signInButton = page.getByRole('button', { name: 'Sign in' });
        this.errorMessage = page.getByRole('alert');
    }

    /** Navigates to the sign-in page. */
    async open() {
        await openPath(this.page, SignInPage.path);
    }

    /**
     * Fills email and password (either may be empty) and clicks "Sign in". Accepted: the shop goes on to the page
     * that asked for the sign-in (the shop by default). Refused: the sign-in page stays, with the error shown.
     */
    async signIn(email: string, password: string) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.signInButton.click();
        await this.page.waitForLoadState();
    }
}
