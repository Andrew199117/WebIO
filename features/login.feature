Feature: Login flow.

As U user I can login into Secure are.


Scenario: Successfull Login with valid credentials.
Given I am on Login page 
When I login with 'tomsmith' and 'SuperSecretPassword!'
Then I should see a flash message saying 'You logged into a secure area!'
