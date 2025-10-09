import { Page, Locator, expect } from '@playwright/test';
import {SEARCH_RESULT} from "../selectors/searchResult";

export class SearchResultPage {
    readonly page: Page;
    readonly searchedResultSection: Locator;

    constructor(page: Page) {
        this.page = page;
        this.searchedResultSection = page.getByTestId(SEARCH_RESULT.resultsSection);
    }

    async openMovieByName(title: string) {
        await this.page.getByRole('link', { name: new RegExp(`${title}`, ) }).first().click();
    }
}
