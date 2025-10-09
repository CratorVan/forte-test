import { Page, expect } from '@playwright/test';

export async function cookiesBannerResolver(page: Page, accept: boolean) {
    const cookieBanner = page.getByTestId('consent-banner');
    const acceptButton = cookieBanner.getByTestId('accept-button');
    const rejectButton = cookieBanner.getByTestId('reject-button');

    const isVisible = await cookieBanner.isVisible();
    if (!isVisible) return;

    const targetButton = accept ? acceptButton : rejectButton;
    await expect(targetButton).toBeVisible({ timeout: 5000 });

    await targetButton.click();

    await expect(cookieBanner).toBeHidden({ timeout: 5000 });
}