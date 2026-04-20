Feature: Implementing end to end Ecommerce Automation
@Regression
@Smoke
Scenario Outline: Test placing order and its validations
  Given Login to Ecommerce Website with "<Username>" and "<password>"
  When Add "<productName>" product to Cart
  Then Verify "<productName>" product is displaying in cart
  When Enter Valid Details and Place Order with Country "<country>"
  Then Verify Order is successfully Placed 
  When Go to Orders Detail Page
  Then Check Placed Order is displaying with view Order Details

Examples: 
|Username       |password |productName|country|
|veeru@gmail.com|Veeru@123|Zara Coat 3|India  |
|veeru1@gmail.com|Veeru@1234|ADIDAS ORIGINAL|India|


@Validations
Scenario: Login Error Validations
  Given Login to Ecommerce Website with "veeru@gmail.com" and "Veeru@1234"
  Then Verify Password Incorrect Error Message
