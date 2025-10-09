import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SearchResultPage } from "../pages/SearchResultPage";
import { MovieDetailsPage } from "../pages/MovieDetailsPage";
import { ChartPage } from "../pages/ChartPage";
import { clickListItemByText } from "../helpers/clickListItemByText";
import { cookiesBannerResolver } from "../helpers/cookiesBannerResolver";

test.describe('IMDb user flow', () => {
    let homePage: HomePage;
    let searchResultPage: SearchResultPage;
    let movieDetailsPage: MovieDetailsPage;
    let chartPage: ChartPage;

    test.beforeEach(async ({ page }) => {
        homePage = new HomePage(page);
        searchResultPage = new SearchResultPage(page);
        movieDetailsPage = new MovieDetailsPage(page);
        chartPage = new ChartPage(page);

        await homePage.goto();

        await cookiesBannerResolver(page, true);
    });

    test('Search and Validate Movie', async ({ page }) => {
        const movieName = 'Inception';

        await homePage.searchMovie(movieName);

        await expect(page).toHaveURL(/find/);

        await searchResultPage.openMovieByName(movieName);

        await movieDetailsPage.validatePageTitle(movieName);
    });

    test('Navigate Top 250 Movies', async ({ page }) => {
        const navLinkCategoryId = 'nav-link-category';
        const text = 'Top 250 movies';

        await homePage.clickMenuButton();

        await clickListItemByText(page, navLinkCategoryId, text);

        await expect(page).toHaveURL(/chart\/top/);

        await chartPage.openFirstItem();

        await expect(page).toHaveURL(/title/);

        await movieDetailsPage.waitForElementsLoads();
    });
});
