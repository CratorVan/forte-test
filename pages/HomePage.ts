import { Page, Locator, expect } from '@playwright/test';
import { HOME } from "../selectors/homePage";

export class HomePage {
    readonly page: Page;
    readonly searchInput: Locator;
    readonly searchButton: Locator;
    readonly menuButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.searchInput = page.getByTestId(HOME.searchInput).first();
        this.searchButton = page.getByRole('button', { name: HOME.searchButton })
        this.menuButton = page.getByLabel( HOME.menuButton)
    }

    async goto() {
        await this.page.goto('');
    }
    async searchMovie(title: string) {
        await this.searchInput.fill(title);
        await this.searchButton.click();
    }

    async clickMenuButton(){
        await expect(this.menuButton).toBeVisible();
        await this.menuButton.click();
    }
}
