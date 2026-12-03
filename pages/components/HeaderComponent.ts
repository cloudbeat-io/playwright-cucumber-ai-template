import { Locator, Page } from 'playwright';
import { CartPage } from '../CartPage';
import { SignInPage } from '../SignInPage';

/**
 * Brewline header on every page: "Brewline" logo on the left, navigation links (Shop, Subscriptions, …) in the
 * middle; on the right "Sign in" (signed out) or "Hi, <name>" with a "Sign out" button (signed in), then the cart
 * icon with the number of bags.
 */
export class HeaderComponent {
    /** "Sign in" link at the top right; shown only while signed out. */
    readonly signInLink: Locator;
    /** "Hi, <name>" greeting at the top right, the part of the email before "@"; shown only while signed in. */
    readonly greeting: Locator;
    /** "Sign out" button next to the greeting; shown only while signed in. */
    readonly signOutButton: Locator;
    /** Cart icon at the top right (link named "Cart"); opens "Your Cart". */
    readonly cartLink: Locator;
    /** Number on the cart icon: bags in the cart, "0" when it is empty. */
    readonly cartCount: Locator;

    constructor(private readonly page: Page) {
        this.signInLink = page.getByRole('link', { name: 'Sign in' });
        this.greeting = page.locator('[id="greeting"]');
        this.signOutButton = page.getByRole('button', { name: 'Sign out' });
        this.cartLink = page.getByRole('link', { name: 'Cart' });
        this.cartCount = page.locator('[id="cart-count"]');
    }

    /** Clicks the cart icon; navigates to "Your Cart". */
    async openCart(): Promise<CartPage> {
        await this.cartLink.click();
        return new CartPage(this.page);
    }

    /** Clicks "Sign in"; navigates to the sign-in page. */
    async openSignIn(): Promise<SignInPage> {
        await this.signInLink.click();
        return new SignInPage(this.page);
    }

    /** Clicks "Sign out"; the shop returns to the home page, signed out (the cart is kept). */
    async signOut() {
        await this.signOutButton.click();
        await this.signInLink.waitFor();
    }

    /** Number of bags shown on the cart icon. */
    async getCartCount(): Promise<number> {
        return Number(await this.cartCount.innerText());
    }
}
