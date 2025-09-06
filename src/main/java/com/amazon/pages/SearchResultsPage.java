package com.amazon.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.support.ui.Select;
import java.util.List;

public class SearchResultsPage extends BasePage {
    // Locators
    private static final By PRODUCT_TITLES = By.cssSelector("h2 a.a-link-normal span.a-text-normal");
    private static final By PRODUCT_PRICES = By.cssSelector("span.a-price-whole");
    private static final By DEPARTMENT_FILTERS = By.id("departments");
    private static final By SORT_DROPDOWN = By.id("s-result-sort-select");
    private static final String BRAND_FILTER_TEMPLATE = "//span[text()='Brands']/ancestor::div[contains(@class, 'a-section')]//span[contains(text(), '%s')]";
    private static final By PRIME_ELIGIBLE = By.xpath("//span[text()='Prime Eligible']");

    public SearchResultsPage(WebDriver driver) {
        super(driver);
    }

    public List<String> getProductTitles() {
        return getTexts(PRODUCT_TITLES);
    }

    public List<String> getProductPrices() {
        return getTexts(PRODUCT_PRICES);
    }

    public SearchResultsPage applyFilter(String filterType, String filterValue) {
        switch (filterType.toUpperCase()) {
            case "BRAND":
                By brandLocator = By.xpath(String.format(BRAND_FILTER_TEMPLATE, filterValue));
                click(brandLocator);
                takeScreenshot("SearchResults_AfterBrandFilter_" + filterValue);
                break;
            case "PRIME":
                click(PRIME_ELIGIBLE);
                takeScreenshot("SearchResults_AfterPrimeFilter");
                break;
            case "DEPARTMENT":
                if (isElementVisible(DEPARTMENT_FILTERS)) {
                    click(By.xpath(String.format("//span[contains(text(), '%s')]", filterValue)));
                    takeScreenshot("SearchResults_AfterDepartmentFilter_" + filterValue);
                }
                break;
        }
        waitForPageLoad();
        return this;
    }

    public String getFirstProductTitle() {
        List<String> titles = getProductTitles();
        return titles.isEmpty() ? "" : titles.get(0);
    }

    public SearchResultsPage sortBy(String sortOption) {
        Select sortSelect = new Select(waitForElement(SORT_DROPDOWN));
        sortSelect.selectByValue(sortOption);
        waitForPageLoad();
        return this;
    }
}
