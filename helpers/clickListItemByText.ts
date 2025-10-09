import { Page } from '@playwright/test';

export async function clickListItemByText(page: Page, testId: string, text: string) {

    const item = page.getByTestId(testId).getByText(text, { exact: true });
    await item.click();
}
