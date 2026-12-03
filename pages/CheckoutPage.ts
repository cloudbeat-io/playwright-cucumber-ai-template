import { Locator, Page } from 'playwright';
import { openPath } from '../support/navigation';
import { HeaderComponent } from './components/HeaderComponent';
import { OrderConfirmationPage } from './OrderConfirmationPage';

/** Details of an order as the checkout form asks for them. */
export interface OrderDetails {
    name: string;
    address: string;
    card: string;
}

/**
 * "Checkout" page: Full name, Address and Card number fields, a "Place Order" button and a note that no payment is
 * taken. Signed-out customers are sent to sign in first; an empty cart sends them back to the cart. A refused
 * order shows the page again with an error above the form and the values kept.
 */
export class CheckoutPage {
    static readonly path = '/checkout';

    readonly header: HeaderComponent;
    /** "Full name" field. */
    readonly nameInput: Locator;
    /** "Address" field, below Full name. */
    readonly addressInput: Locator;
    /** "Card number" field (placeholder "4242 4242 4242 4242"), below Address. */
    readonly cardInput: Locator;
    /** "Place Order" button at the bottom of the form. */
    readonly placeOrderButton: Locator;
    /** Error box above the form after a refused order, e.g. "Enter a valid card number". */
    readonly errorMessage: Locator;

    constructor(private readonly page: Page) {
        this.header = new HeaderComponent(page);
        this.nameInput = page.getByLabel('Full name');
        this.addressInput = page.getByLabel('Address');
        this.cardInput = page.getByLabel('Card number');
        this.placeOrderButton = page.getByRole('button', { name: 'Place Order' });
        this.errorMessage = page.getByRole('alert');
    }

    /** Navigates to checkout (the shop may redirect: to sign in, or to an empty cart). */
    async open() {
        await openPath(this.page, CheckoutPage.path);
    }

    /**
     * Fills the form (any field may be empty) and clicks "Place Order". Accepted: navigates to the order
     * confirmation. Refused: the checkout page stays, with the error shown.
     */
    async placeOrder(order: OrderDetails): Promise<OrderConfirmationPage> {
        await this.nameInput.fill(order.name);
        await this.addressInput.fill(order.address);
        await this.cardInput.fill(order.card);
        await this.placeOrderButton.click();
        await this.page.waitForLoadState();
        return new OrderConfirmationPage(this.page);
    }
}
