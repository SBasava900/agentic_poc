package com.amazon.cucumber.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.Select;
import org.openqa.selenium.support.ui.WebDriverWait;
import java.time.Duration;
import java.util.List;
import java.util.stream.Collectors;

public class SearchResultsPage {
    private final WebDriver driver;
    private final WebDriverWait wait;

    // Locators
    private static final By PRODUCT_TITLES = By.cssSelector("h2 a.a-link-normal span.a-text-normal");
    private static final By PRODUCT_PRICES = By.cssSelector("span.a-price-whole");
    private static final By DEPARTMENT_FILTERS = By.id("departments");
    private static final By SORT_DROPDOWN = By.id("s-result-sort-select");
    private static final String BRAND_FILTER_TEMPLATE = "//span[text()='Brands']/ancestor::div[contains(@class, 'a-section')]//span[contains(text(), '%s')]";
    private static final By PRIME_ELIGIBLE = By.xpath("//span[text()='Prime Eligible']");

    public SearchResultsPage(WebDriver driver) {
        this.driver = driver;
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(30));
    }

    public List<String> getProductTitles() {
        wait.until(ExpectedConditions.presenceOfAllElementsLocatedBy(PRODUCT_TITLES));
        return driver.findElements(PRODUCT_TITLES)
                .stream()
                .map(element -> element.getText())
                .collect(Collectors.toList());
    }

    public List<String> getProductPrices() {
        return driver.findElements(PRODUCT_PRICES)
                .stream()
                .map(element -> element.getText())
                .collect(Collectors.toList());
    }

    public SearchResultsPage applyFilter(String filterType, String filterValue) {
        switch (filterType.toUpperCase()) {
            case "BRAND":
                By brandLocator = By.xpath(String.format(BRAND_FILTER_TEMPLATE, filterValue));
                wait.until(ExpectedConditions.elementToBeClickable(brandLocator)).click();
                break;
            case "PRIME":
                wait.until(ExpectedConditions.elementToBeClickable(PRIME_ELIGIBLE)).click();
                break;
            case "DEPARTMENT":
                if (isElementVisible(DEPARTMENT_FILTERS)) {
                    By departmentLocator = By.xpath(String.format("//span[contains(text(), '%s')]", filterValue));
                    wait.until(ExpectedConditions.elementToBeClickable(departmentLocator)).click();
                }
                break;
        }
        wait.until(ExpectedConditions.jsReturnsValue("return document.readyState === 'complete';"));
        return this;
    }

    public String getFirstProductTitle() {
        List<String> titles = getProductTitles();
        return titles.isEmpty() ? "" : titles.get(0);
    }

    public SearchResultsPage sortBy(String sortOption) {
        Select sortSelect = new Select(wait.until(ExpectedConditions.elementToBeClickable(SORT_DROPDOWN)));
        sortSelect.selectByValue(sortOption);
        wait.until(ExpectedConditions.jsReturnsValue("return document.readyState === 'complete';"));
        return this;
    }

    private boolean isElementVisible(By locator) {
        try {
            return wait.until(ExpectedConditions.visibilityOfElementLocated(locator)).isDisplayed();
        } catch (Exception e) {
            return false;
        }
    }
}
