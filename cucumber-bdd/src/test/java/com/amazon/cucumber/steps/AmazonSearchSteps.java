package com.amazon.cucumber.steps;

import com.amazon.cucumber.context.TestContext;
import com.amazon.cucumber.pages.HomePage;
import com.amazon.cucumber.pages.SearchResultsPage;
import io.cucumber.datatable.DataTable;
import io.cucumber.java.After;
import io.cucumber.java.Before;
import io.cucumber.java.Scenario;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;
import org.junit.Assert;
import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;

import java.util.List;
import java.util.Map;

public class AmazonSearchSteps {
    private final TestContext context;
    private HomePage homePage;
    private SearchResultsPage searchResultsPage;
    private Scenario scenario;

    public AmazonSearchSteps(TestContext context) {
        this.context = context;
    }

    @Before
    public void setup(Scenario scenario) {
        this.scenario = scenario;
        homePage = new HomePage(context.getDriver());
    }

    @After
    public void tearDown(Scenario scenario) {
        if (scenario.isFailed()) {
            byte[] screenshot = ((TakesScreenshot) context.getDriver()).getScreenshotAs(OutputType.BYTES);
            scenario.attach(screenshot, "image/png", "Failed Screenshot");
        }
        context.quitDriver();
    }

    @Given("I am on the Amazon homepage")
    public void i_am_on_the_amazon_homepage() {
        homePage.navigate();
        takeScreenshot("Homepage Navigation");
    }

    @When("I search for {string}")
    public void i_search_for(String product) {
        searchResultsPage = homePage.searchProduct(product);
        takeScreenshot("After Search");
    }

    @Then("I should see search results")
    public void i_should_see_search_results() {
        Assert.assertFalse("No products found in search results", 
            searchResultsPage.getProductTitles().isEmpty());
        takeScreenshot("Search Results");
    }

    @Then("I should see product prices")
    public void i_should_see_product_prices() {
        Assert.assertFalse("No product prices found", 
            searchResultsPage.getProductPrices().isEmpty());
        takeScreenshot("Product Prices");
    }

    @When("I apply the following filters:")
    public void i_apply_the_following_filters(DataTable dataTable) {
        List<Map<String, String>> filters = dataTable.asMaps();
        for (Map<String, String> filter : filters) {
            searchResultsPage.applyFilter(
                filter.get("filterType"),
                filter.get("filterValue")
            );
            takeScreenshot("After Applying " + filter.get("filterType"));
        }
    }

    @When("I sort the results by {string}")
    public void i_sort_the_results_by(String sortOption) {
        searchResultsPage.sortBy(sortOption);
        takeScreenshot("After Sorting");
    }

    @Then("I should see filtered search results")
    public void i_should_see_filtered_search_results() {
        Assert.assertFalse("No products found after filtering",
            searchResultsPage.getFirstProductTitle().isEmpty());
        takeScreenshot("Filtered Results");
    }

    private void takeScreenshot(String name) {
        if (scenario != null) {
            byte[] screenshot = ((TakesScreenshot) context.getDriver()).getScreenshotAs(OutputType.BYTES);
            scenario.attach(screenshot, "image/png", name);
        }
    }
}
