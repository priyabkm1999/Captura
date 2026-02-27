const { expect } = require('@playwright/test');

async function login(page) {
    // Navigate to STG / Production login
    await page.goto('https://accountstg.eflag.in/users/sign_in', { waitUntil: 'networkidle' });

    // Wait for login page to fully load
    await page.waitForSelector('#user_email', { timeout: 10000 });

    // Fill credentials
    await page.fill('#user_email', 'admin@parxsys.com');
    await page.fill('#user_password', 'ampmDW@789');

    // Click Login button
    await page.getByRole('button', { name: 'Login' }).click();

    // Wait for post-login text
    await page.waitForTimeout(2000); // small wait for page load

    // ✅ Optional: Check if "captura" link exists
    const capturaLink = page.locator('role=link[name="captura"]');
    if (await capturaLink.isVisible({ timeout: 5000 }).catch(() => false)) {
        await capturaLink.click();
    }

    // Continue with dashboard verification
    await expect(page.getByText('Welcome, Admin User')).toBeVisible();
}

module.exports = { login };
