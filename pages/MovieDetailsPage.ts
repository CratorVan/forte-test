import { Page, Locator, expect } from '@playwright/test';
import {MOVIE_DETAILS} from "../selectors/movieDetails";

export class MovieDetailsPage {
    readonly page: Page;
    readonly heroParent:Locator;
    readonly heroTitle: Locator;
    readonly ratingBox: Locator;

    constructor(page: Page) {
        this.page = page;
        this.heroTitle = page.getByTestId(MOVIE_DETAILS.heroTitle);
        this.heroParent = page.getByTestId(MOVIE_DETAILS.heroParent)
        this.ratingBox = page.getByTestId(MOVIE_DETAILS.ratingBox)
            .filter({ has: page.locator(':visible') })
            .first();
    }

    async waitForElementsLoads() {
        const link = this.heroParent
            .locator(MOVIE_DETAILS.releaseInfoLink)
            .first();
        await expect(this.heroTitle).toBeVisible({ timeout: 10000 });
        await expect(this.ratingBox).toBeVisible({ timeout: 10000 });
        await expect(link).toBeVisible({ timeout: 10000 });
    }

    async validatePageTitle(title: string) {
        await expect(this.heroTitle).toHaveText(title);
    }
}
