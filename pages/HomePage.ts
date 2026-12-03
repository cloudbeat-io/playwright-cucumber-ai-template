import { Locator, Page } from 'playwright';
import { openPath } from '../support/navigation';
import { HeaderComponent } from './components/HeaderComponent';

/**
 * Brewline home page: big heading "Fresh roasts, delivered weekly." with "Shop Coffee" and "Start a Subscription"
 * buttons, three coloured coffee bags on the right, and three featured roast cards below.
 */
export class HomePage {
    static readonly path = '/';

    readonly header: HeaderComponent;
    /** Main heading, "Fresh roasts, delivered weekly." (broken over two lines). */
    readonly heading: Locator;
    /** Featured roast cards below the hero: name, tasting notes and price, each a link to its roast page. */
    readonly featuredRoasts: Locator;

    constructor(private readonly page: Page) {
        this.header = new HeaderComponent(page);
        this.heading = page.getByRole('heading', { level: 1 });
        this.featuredRoasts = page.getByRole('main').getByRole('link').filter({ has: page.getByRole('heading', { level: 3 }) });
    }

    /** Navigates to the home page. */
    async open() {
        await openPath(this.page, HomePage.path);
    }

    /** Heading text with its line break as a space, e.g. "Fresh roasts, delivered weekly." */
    async getHeading(): Promise<string> {
        return (await this.heading.innerText()).replace(/\s+/g, ' ').trim();
    }
}
