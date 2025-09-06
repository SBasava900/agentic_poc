package com.amazon.cucumber.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.Keys;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import java.time.Duration;

public class HomePage {
    private final WebDriver driver;
    private final WebDriverWait wait;

    // Locators
    private static final By SEARCH_BOX = By.id("twotabsearchtextbox");
    private static final By SEARCH_SUBMIT = By.id("nav-search-submit-button");
    private static final By SIGN_IN_MODAL = By.id("nav-signin-tooltip");
    private static final By LOCATION_POPUP = By.id("glow-toaster-container");

    private static final String BASE_URL = "https://www.amazon.com";

    public HomePage(WebDriver driver) {
        this.driver = driver;
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(30));
    }

    public HomePage navigate() {
        driver.get(BASE_URL);
        handlePopups();
        return this;
    }

    private void handlePopups() {
        try {
            if (isElementVisible(LOCATION_POPUP)) {
                driver.findElement(By.tagName("body")).sendKeys(Keys.ESCAPE);
            }
            if (isElementVisible(SIGN_IN_MODAL)) {
                driver.findElement(By.tagName("body")).sendKeys(Keys.ESCAPE);
            }
        } catch (Exception e) {
            // Ignore popup handling errors
        }
    }

    public SearchResultsPage searchProduct(String productName) {
        wait.until(ExpectedConditions.elementToBeClickable(SEARCH_BOX)).sendKeys(productName);
        driver.findElement(SEARCH_SUBMIT).click();
        return new SearchResultsPage(driver);
    }

    private boolean isElementVisible(By locator) {
        try {
            return wait.until(ExpectedConditions.visibilityOfElementLocated(locator)).isDisplayed();
        } catch (Exception e) {
            return false;
        }
    }
}
