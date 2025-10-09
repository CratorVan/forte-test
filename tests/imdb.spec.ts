import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SearchResultPage } from "../pages/SearchResultPage";
import { MovieDetailsPage } from "../pages/MovieDetailsPage";
import {clickListItemByText} from "../helpers/clickListItemByText";
import {ChartPage} from "../pages/ChartPage";

test.describe('IMDb user flow', () => {
    test('Search and Validate Movie', async ({ page }) => {
        const homePage = new HomePage(page);
        const searchResultPage = new SearchResultPage(page);
        const movieDetailsPage = new MovieDetailsPage(page);
        const movieName = 'Inception';

        await homePage.goto();

        await homePage.searchMovie(movieName);

        await expect(page).toHaveURL(/find/);

        await searchResultPage.openMovieByName(movieName);

        await movieDetailsPage.validatePageTitle(movieName);

    });

    test('Navigate Top 250 Movies', async ({page}) => {
        const homePage = new HomePage(page);
        const chartPage = new ChartPage(page);
        const movieDetailPage = new MovieDetailsPage(page);
        const navLinkCategoryId = 'nav-link-category';
        const text = 'Top 250 movies';

        await homePage.goto();

        await homePage.clickMenuButton();

        await clickListItemByText(page, navLinkCategoryId, text);

        await expect(page).toHaveURL(/chart\/top/);

        await chartPage.openFirstItem();

        await expect(page).toHaveURL(/title/);

        await movieDetailPage.waitForElementsLoads();
    })
});
