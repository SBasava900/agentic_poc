package com.amazon.tests;

import com.amazon.pages.HomePage;
import com.amazon.pages.SearchResultsPage;
import com.amazon.utils.DriverManager;
import com.amazon.utils.TestConfig;
import org.openqa.selenium.WebDriver;
import org.testng.Assert;
import org.testng.annotations.*;

public class AmazonSearchTest {
    private WebDriver driver;
    private HomePage homePage;

    @BeforeMethod
    public void setup() {
        driver = DriverManager.getDriver();
        homePage = new HomePage(driver);
    }

    @Test
    public void testSearchFunctionality() {
        SearchResultsPage searchResultsPage = homePage
            .navigate()
            .searchProduct(TestConfig.SearchData.KEYWORDS[0]);

        // Verify products are displayed
        Assert.assertFalse(searchResultsPage.getProductTitles().isEmpty(),
            "No products found in search results");

        // Verify product prices are displayed
        Assert.assertFalse(searchResultsPage.getProductPrices().isEmpty(),
            "No product prices found");
    }

    @Test
    public void testFilterAndSortFunctionality() {
        SearchResultsPage searchResultsPage = homePage
            .navigate()
            .searchProduct(TestConfig.SearchData.KEYWORDS[0]);

        // Apply department filter
        searchResultsPage = searchResultsPage.applyFilter(
            "DEPARTMENT",
            TestConfig.Filters.DEPARTMENT
        );

        // Apply brand filter
        searchResultsPage = searchResultsPage.applyFilter(
            "BRAND",
            TestConfig.Filters.BRAND
        );

        // Sort by price low to high
        searchResultsPage = searchResultsPage.sortBy(TestConfig.Filters.SORT);

        // Verify filter applied successfully
        String firstProduct = searchResultsPage.getFirstProductTitle();
        Assert.assertFalse(firstProduct.isEmpty(),
            "No products found after applying filters");
    }

    @AfterMethod
    public void tearDown() {
        DriverManager.quitDriver();
    }
}
