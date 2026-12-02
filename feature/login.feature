Feature: Login Feature of Adactin Hotel Application
Scenario: Login function with valid cred


Given user is on the login page of the application,
When user enters the valid userName,valid Password and clicks the login button
Then user will navigate to the  Search Hotel page

@smoke
Scenario Outline: Login with Multiple set of invalid test data
Given user is on the login page of the application,
When user enters the "<userName>", valid "<Password>" and clicks the login button
Then user will sees the error message.
Examples:
|userName||Password|
|trends06208||J5d|
|Tren||J5dk6|
| t   ||    r |