Feature: Cart
  As a customer
  I want to collect roasts in my cart
  So that I can buy them together

  @smoke @ui
  Scenario: Adding a roast updates the cart badge
    Given I open the roast page "morning-ridge"
    When I add 1 bag to the cart
    Then the cart badge shows 1
    And the cart contains "Morning Ridge × 1"

  @ui
  Scenario: Cart total adds up different roasts
    Given I add 1 bag of "harbor-blend" to the cart
    And I add 1 bag of "cloud-forest" to the cart
    When I open the cart
    Then the cart total is "$34"

  @ui
  Scenario Outline: Cart total by roast and quantity: <bags> × <roast>
    Given I open the roast page "<roast>"
    When I add <bags> bags to the cart
    Then the cart badge shows <bags>
    And the cart total is "<total>"

    Examples:
      | roast        | bags | total |
      | velvet-dusk  | 2    | $36   |
      | harbor-blend | 1    | $15   |
      | cloud-forest | 3    | $57   |

  @ui
  Scenario: Keep Shopping returns to the shop
    Given I add 1 bag of "ember-decaf" to the cart
    When I click Keep Shopping
    Then 6 roasts are listed

  @ui
  Scenario: Checkout asks a signed-out customer to sign in
    Given I add 1 bag of "midnight-oil" to the cart
    When I click Checkout
    Then I am asked to sign in
