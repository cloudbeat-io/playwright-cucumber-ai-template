import { Locator, Page } from 'playwright';
import { openPath } from '../support/navigation';
import { HeaderComponent } from './components/HeaderComponent';
import { ProductPage } from './ProductPage';

/** "Our Roasts" shop page: a grid of roast cards (colour swatch, name, tasting notes, price per bag). */
export class ShopPage {
    static readonly path = '/shop';

    readonly header: HeaderComponent;
    /** "Our Roasts" page heading. */
    readonly heading: Locator;
    /** Roast cards in the grid, each a link to its roast page. */
    readonly roastCards: Locator;

    constructor(private readonly page: Page) {
        this.header = new HeaderComponent(page);
        this.heading = page.getByRole('heading', { name: 'Our Roasts' });
        this.roastCards = page.getByRole('main').getByRole('link').filter({ has: page.getByRole('heading', { level: 3 }) });
    }

    /** Navigates to the shop. */
    async open() {
        await openPath(this.page, ShopPage.path);
    }

    /** The card of one roast, found by its name, e.g. "Velvet Dusk". */
    roastCard(name: string): Locator {
        return this.roastCards.filter({ has: this.page.getByRole('heading', { name, exact: true }) });
    }

    /** Clicks a roast's card; navigates to its roast page. */
    async openRoast(name: string): Promise<ProductPage> {
        await this.roastCard(name).click();
        return new ProductPage(this.page);
    }
}
