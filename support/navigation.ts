import { Page } from 'playwright';
import { baseUrl } from './config';

/**
 * Opens a path of the application and checks it answered. Every page object's `open()` goes through here, so when
 * the application is down every scenario fails with the same error, "The application answered HTTP 503 Service
 * Unavailable (/cart)": an outage shows up as an HTTP error, not as a confusing failed assertion about the page.
 */
export async function openPath(page: Page, path: string) {
    const response = await page.goto(baseUrl + path);
    checkAnswer(response?.status(), response?.statusText(), path);
}

/** Throws when the application answered with an HTTP error (4xx or 5xx). */
export function checkAnswer(status: number | undefined, statusText: string | undefined, path: string) {
    if (status !== undefined && status >= 400) {
        throw new Error(`The application answered HTTP ${status} ${statusText ?? ''} (${path})`.replace(/\s+\(/, ' ('));
    }
}
