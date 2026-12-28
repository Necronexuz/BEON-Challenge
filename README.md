# BEON-Challenge-
This contains the Automation Challenge for the interview on the 22 of December 

## :gear: Setup

Prerequisites:
- Node.js 22 (22.13.0 or newer within the 22.x release line)
- npm
- Google Chrome (if running tests in Chrome)

Clone and Install
1. `git clone https://github.com/helenanull/cypress-example.git`
2. npm install

## :heavy_check_mark: Technologies & Framework
this project makes use of the following tools and technologies for execute the coded automated test:
- __Cypress:__ A JavaScript-based end-to-end testing framework used to automate browser interactions, validate application behavior, and execute UI and API tests.
- __nNode.js:__ The JavaScript runtime used to manage project dependencies and execute automation commands through npm scripts.
- __Allure:__ A test reporting tool integrated with Cypress to generate detailed and structured test reports, providing visibility into test execution, results, and failures. 

__Framework__
The project follows the Page Object Model (POM) design pattern to improve test organization, maintainability, and code reusability.

This approach separates the application's page elements and interactions from the test specifications. Each page is represented by a dedicated object or class that encapsulates its selectors and reusable actions.

__../e2e__: Folder which describe all the separate Cypress scenarios for cypress and user all the instance for each Page Objects used during execution.
__../pages__: Folder storing all the classes for each Page Object containing all the methods related itself and his locators.
__../selectors__: Folder containing all the separate selector (id, value, css, etc...) used for each Page Object in the pages/ files.
__../selectors__: Files containing the DOM selectors [ID, Class, Tag, CSS, etc...] used for the correspondent page Object and separated to have more stable selectors that may change in the future. 
__../fixtures__: Files containing test data used during the cypress scenarios and JSON files used for API testing flows.
__../support/Logger.js__:Support class created and used  to have a better track of the testing flow (UI and API) implementing methods we can call the test scenarios and using the Cypress cy.log() function.

## :heavy_check_mark: Run tests

- Cypress test runner (cypress __open__):
    - **`npm run cy:open:web`** - desktop view
    - **`npm run cy:open:mob`** - mobile view

- Cypress __headless mode__ (cypress __run__):
    - **`npm run cy:run:web`** - desktop view
    - **`npm run cy:run:mob`** - mobile view
- Allure __Tests and Report__ (allure __script__):
    - **`npm run test:allure`** - Allure repot view

## :lady_beetle: Manual QA Bug Report (Simulated Jira Ticket)
- ○ Title: ___RTM12345: Checkout: Your Information - Last Name input text affecting___
- ○ Description: 
    Input any text on the Last Name text field is reflected in fist name text field, deleting existing values (if any) and only showing the last input key characther.
- ○ Steps to Reproduce
    1. Open https://www.saucedemo.com/
    2. Login as a ___problem_user___
    3. Add any item to cart 
    4. Go to cart
    5. Click Checkout button
    6. Input any text value on First name text field
    7. Input any text value on Last name text field
- ○ Expected vs Actual Results
  [![Screenshot-2026-12-28-at-1-30-26-p-m.png](https://i.postimg.cc/CxRNDPqS/Screenshot-2026-12-28-at-1-30-26-p-m.png)](https://postimg.cc/gxP8bKsT)
- ○ Severity: Critical (Checkout workflow is completly blocked)

