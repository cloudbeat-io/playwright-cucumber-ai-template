import { Locator, Page } from 'playwright';
import { openPath } from '../support/navigation';
import { CheckoutPage } from './CheckoutPage';
import { HeaderComponent } from './components/HeaderComponent';
import { ShopPage } from './ShopPage';

/**
 * "Your Cart": a table with one row per roast ("Velvet Dusk × 2" and its price) and a "Total" row, then
 * "Checkout" and "Keep Shopping"; an empty cart shows "Your cart is empty." and a "Shop Coffee" button instead.
 */
export class CartPage {
    static readonly path = '/cart';

    readonly header: HeaderComponent;
    /** One row per roast in the cart: "<roast> × <bags>" and the line price. */
    readonly lines: Locator;
    /** Cart total in the "Total" row, e.g. "$36". */
    readonly total: Locator;
    /** "Checkout" button under the table; goes to checkout, or to sign in first when signed out. */
    readonly checkoutButton: Locator;
    /** "Keep Shopping" button next to Checkout; goes back to the shop. */
    readonly keepShoppingButton: Locator;
    /** "Your cart is empty." message, shown instead of the table. */
    readonly emptyMessage: Locator;

    constructor(private readonly page: Page) {
        this.header = new HeaderComponent(page);
        this.lines = page.getByRole('main').getByRole('row').filter({ hasNotText: 'Total' });
        this.total = page.locator('[id="cart-total"]');
        this.checkoutButton = page.getByRole('link', { name: 'Checkout' });
        this.keepShoppingButton = page.getByRole('link', { name: 'Keep Shopping' });
        this.emptyMessage = page.getByText('Your cart is empty.');
    }

    /** Navigates to the cart. */
    async open() {
        await openPath(this.page, CartPage.path);
    }

    /** Clicks "Checkout"; navigates to checkout when signed in (otherwise the shop asks to sign in first). */
    async checkout(): Promise<CheckoutPage> {
        await this.checkoutButton.click();
        return new CheckoutPage(this.page);
    }

    /** Clicks "Keep Shopping"; navigates to the shop. */
    async keepShopping(): Promise<ShopPage> {
        await this.keepShoppingButton.click();
        return new ShopPage(this.page);
    }

    /** Lines of the cart as text, e.g. ["Velvet Dusk × 2 $36"]. */
    async getLines(): Promise<string[]> {
        return (await this.lines.allInnerTexts()).map(l => l.replace(/\s+/g, ' ').trim());
    }
}
