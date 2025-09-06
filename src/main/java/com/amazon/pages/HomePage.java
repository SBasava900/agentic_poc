package com.amazon.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.Keys;
import org.openqa.selenium.WebDriver;

public class HomePage extends BasePage {
    // Locators
    private static final By SEARCH_BOX = By.id("twotabsearchtextbox");
    private static final By SEARCH_SUBMIT = By.id("nav-search-submit-button");
    private static final By SIGN_IN_MODAL = By.id("nav-signin-tooltip");
    private static final By LOCATION_POPUP = By.id("glow-toaster-container");

    private final String BASE_URL = "https://www.amazon.com";

    public HomePage(WebDriver driver) {
        super(driver);
    }

    public HomePage navigate() {
        driver.get(BASE_URL);
        handlePopups();
        takeScreenshot("HomePage_Navigation");
        return this;
    }

    private void handlePopups() {
        // Handle location popup if present
        if (isElementVisible(LOCATION_POPUP)) {
            driver.findElement(By.tagName("body")).sendKeys(Keys.ESCAPE);
        }
        // Handle sign-in suggestion if present
        if (isElementVisible(SIGN_IN_MODAL)) {
            driver.findElement(By.tagName("body")).sendKeys(Keys.ESCAPE);
        }
        takeScreenshot("HomePage_AfterHandlingPopups");
    }

    public SearchResultsPage searchProduct(String productName) {
        type(SEARCH_BOX, productName);
        takeScreenshot("HomePage_AfterTypingSearch");
        click(SEARCH_SUBMIT);
        waitForPageLoad();
        takeScreenshot("HomePage_AfterSearch");
        return new SearchResultsPage(driver);
    }
}
