import { Locator, Page } from 'playwright';
import { HeaderComponent } from './components/HeaderComponent';

/**
 * Order confirmation (`/order/<number>`): a green box "Thank you — order <number> is placed. It ships Monday."
 * and a "Keep Shopping" button.
 */
export class OrderConfirmationPage {
    readonly header: HeaderComponent;
    /** Green confirmation box, "Thank you — order <number> is placed. It ships Monday." */
    readonly confirmation: Locator;
    /** The order number in bold inside the confirmation, 10 letters and digits, e.g. "F6E1CF9B40". */
    readonly orderNumber: Locator;

    constructor(private readonly page: Page) {
        this.header = new HeaderComponent(page);
        this.confirmation = page.getByRole('status');
        this.orderNumber = page.locator('[id="order-number"]');
    }

    /** The order number shown, e.g. "F6E1CF9B40". */
    async getOrderNumber(): Promise<string> {
        return (await this.orderNumber.innerText()).trim();
    }
}
