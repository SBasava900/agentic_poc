Feature: Amazon Search and Filter Functionality
  As a user
  I want to search for products on Amazon
  So that I can find and filter items I want to purchase

  Background:
    Given I am on the Amazon homepage

  @smoke
  Scenario: Search for a product
    When I search for "laptop"
    Then I should see search results
    And I should see product prices

  @regression
  Scenario: Apply filters to search results
    When I search for "mobile"
    And I apply the following filters:
      | filterType  | filterValue   |
      | DEPARTMENT | Electronics   |
      | BRAND      | Apple        |
    And I sort the results by "price-asc"
    Then I should see filtered search results

  @regression
  Scenario Outline: Search different products
    When I search for "<product>"
    Then I should see search results
    And I should see product prices

    Examples:
      | product    |
      | laptop     |
      | headphones |
      | mobile     |
