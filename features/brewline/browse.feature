Feature: Browse the roasts
  As a coffee lover
  I want to see the roasts and their details
  So that I can pick one

  @smoke @ui
  Scenario: Home page shows the weekly delivery offer
    When I open the home page
    Then the home page heading is "Fresh roasts, delivered weekly."
    And 3 roasts are featured

  @smoke @ui
  Scenario: Shop lists all six roasts
    When I open the shop
    Then 6 roasts are listed

  @ui
  Scenario: Roast page shows the price per bag
    Given I open the shop
    When I open the roast "Velvet Dusk"
    Then the roast page shows "Velvet Dusk" at "$18 · 340 g bag"

  @ui
  Scenario: Roast page shows the delivery estimate
    When I open the roast page "harbor-blend"
    Then the delivery estimate "Order today, at your door by Wednesday." is shown

  @api
  Scenario: Roasts are available through the API
    When I ask the product API for the roasts
    Then the API lists 6 roasts, each with a price
