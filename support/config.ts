// Settings for the application under test. Override with environment variables to point the
// suite at another environment without code changes, e.g. BASE_URL=http://localhost:8080 npm test

/** Root URL of the application under test (no trailing slash): the Brewline Coffee demo shop by default. */
export const baseUrl = (process.env.BASE_URL ?? 'https://brewline.demo.cloudbeat.io').replace(/\/$/, '');

/**
 * The customer the "I am signed in" step uses. Brewline accepts any email with its demo password, which it shows
 * on its sign-in page; for a real app, set APP_PASSWORD in the environment (or in CloudBeat) and never commit it.
 */
export const customer = {
    email: process.env.APP_USER ?? 'jane@example.test',
    password: process.env.APP_PASSWORD ?? 'demo-pass',
};

/** A card number the demo shop accepts (no payment is taken). */
export const testCard = '4242 4242 4242 4242';
