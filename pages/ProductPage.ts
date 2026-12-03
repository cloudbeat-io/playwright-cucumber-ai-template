import { Locator, Page } from 'playwright';
import { openPath } from '../support/navigation';
import { CartPage } from './CartPage';
import { HeaderComponent } from './components/HeaderComponent';

/**
 * Roast page (`/product/<slug>`, e.g. `/product/velvet-dusk`): a coloured bag on the left; on the right the tasting
 * notes, the roast name as heading, "$18 · 340 g bag, whole bean or ground.", a quantity select (1–3) with
 * "Add to Cart", and below it the delivery estimate, which appears after a short moment.
 */
export class ProductPage {
    readonly header: HeaderComponent;
    /** Roast name, the page heading, e.g. "Velvet Dusk". */
    readonly name: Locator;
    /** Price line under the name, e.g. "$18 · 340 g bag, whole bean or ground." */
    readonly priceLine: Locator;
    /** "Quantity" select next to "Add to Cart": 1, 2 or 3 bags. */
    readonly quantity: Locator;
    /** "Add to Cart" button; adds the selected number of bags and opens the cart. */
    readonly addToCartButton: Locator;
    /** "Order today, at your door by Wednesday." under the button; hidden at first, shown after a short delay. */
    readonly deliveryEstimate: Locator;

    constructor(private readonly page: Page) {
        this.header = new HeaderComponent(page);
        this.name = page.getByRole('heading', { level: 1 });
        this.priceLine = page.getByText(/· 340 g bag/);
        this.quantity = page.getByRole('combobox', { name: 'Quantity' });
        this.addToCartButton = page.getByRole('button', { name: 'Add to Cart' });
        this.deliveryEstimate = page.locator('[id="delivery-estimate"]');
    }

    /** Navigates straight to a roast's page by its slug, e.g. "velvet-dusk". */
    async open(slug: string) {
        await openPath(this.page, `/product/${slug}`);
    }

    /** Selects the number of bags and clicks "Add to Cart"; navigates to "Your Cart". */
    async addToCart(bags: number): Promise<CartPage> {
        await this.quantity.selectOption(String(bags));
        await this.addToCartButton.click();
        await this.page.waitForURL('**/cart');
        return new CartPage(this.page);
    }
}
