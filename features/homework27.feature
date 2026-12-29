
Feature: Homework 27

  Scenario: Select first checkbox
    Given I open the checkboxes page
    When I select the first checkbox by index
    Then the first checkbox should be selected

  Scenario: Select dropdown option
    Given I open the dropdown page
    When I select "Option 1" from the dropdown
    Then the selected dropdown value should be "1"

  Scenario: Download a file
    Given I open the download page
    When I download the first available file
    Then the file should appear in the downloads folder

  Scenario: Upload a file
    Given I open the upload page
    When I upload a test file
    Then I should see the uploaded file name

  Scenario: Wait for dynamic content
    Given I open the dynamic loading page
    When I click the Start button
    Then I should see the text "Hello World!"
