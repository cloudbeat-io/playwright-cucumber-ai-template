Feature: Sign in
  As a Brewline customer
  I want to sign in with my email and password
  So that I can place orders

  Background:
    Given I open the sign-in page

  # "demo-pass" is Brewline's public demo password (shown on its sign-in page). A real application's password
  # belongs in an environment variable (APP_PASSWORD), as the "I am signed in" step uses it.

  @smoke @ui
  Scenario: Customer signs in
    When I sign in as "jane@example.test" with password "demo-pass"
    Then I am greeted as "Hi, jane"

  @ui
  Scenario: Customer signs out
    Given I sign in as "jane@example.test" with password "demo-pass"
    When I sign out
    Then I am signed out

  @ui
  Scenario: The cart is kept after signing in
    Given I add 3 bags of "morning-ridge" to the cart
    When I sign in as the demo customer
    Then the cart badge shows 3

  @ui @validation
  Scenario Outline: Sign-in is refused: <case>
    When I sign in as "<email>" with password "<password>"
    Then the sign-in error "<error>" is shown
    And I am signed out

    Examples:
      | case             | email                   | password  | error                                     |
      | wrong password   | jane@example.test       | wrong     | Incorrect email or password.              |
      | locked account   | locked@brewline.example | demo-pass | This account is locked. Contact support.  |
      | missing email    |                         | demo-pass | Enter your email and password.            |
      | missing password | jane@example.test       |           | Enter your email and password.            |
