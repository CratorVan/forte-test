import { Page, Locator, expect } from '@playwright/test';
import { CHART } from '../selectors/chartPage'

export class ChartPage {
    readonly page: Page;
    readonly chartMainContent: Locator;

    constructor(page: Page) {
        this.page = page;
        this.chartMainContent = page.getByTestId(CHART.mainContent);
    }

    async openFirstItem() {
        const firstList = this.chartMainContent
            .locator('ul[role="presentation"]')
            .first();
        await firstList.waitFor({ state: 'visible', timeout: 10000 });

        const firstItem = firstList.locator('li').first();
        await firstItem.waitFor({ state: 'visible', timeout: 10000 });

        const link = firstItem.getByRole('heading');
        await link.waitFor({ state: 'visible', timeout: 20000 });
        await link.click();
    }
}


