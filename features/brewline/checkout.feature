Feature: Checkout
  As a signed-in customer
  I want to check out the roasts in my cart
  So that they are delivered

  Background:
    Given I am signed in

  @smoke @ui
  Scenario: Place an order
    Given I add 2 bags of "cloud-forest" to the cart
    When I check out with name "Jane Doe", address "1 Harbor Road, Portland" and the test card
    Then the order is confirmed with an order number
    And the cart badge shows 0

  @ui
  Scenario: Checkout with an empty cart goes back to the cart
    When I go to checkout
    Then the cart is empty

  @ui @validation
  Scenario Outline: An invalid card number is refused: <case>
    Given I add 1 bag of "cloud-forest" to the cart
    When I check out with name "Jane Doe", address "1 Harbor Road, Portland" and card "<card number>"
    Then the checkout error "Enter a valid card number" is shown
    And the cart badge shows 1

    Examples:
      | case          | card number          |
      | 15 digits     | 4242 4242 4242 424   |
      | 17 digits     | 4242 4242 4242 42424 |
      | a letter      | 4242 4242 4242 424a  |
      | dashes        | 4242-4242-4242-4242  |

  @ui @validation
  Scenario Outline: Checkout details are required: <missing field>
    Given I add 1 bag of "cloud-forest" to the cart
    When I check out with name "<name>", address "<address>" and card "<card number>"
    Then the checkout error "Enter your name, address and card number." is shown

    Examples:
      | missing field | name     | address                 | card number         |
      | name          |          | 1 Harbor Road, Portland | 4242 4242 4242 4242 |
      | address       | Jane Doe |                         | 4242 4242 4242 4242 |
      | card number   | Jane Doe | 1 Harbor Road, Portland |                     |
