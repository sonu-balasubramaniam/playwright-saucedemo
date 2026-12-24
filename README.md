# Playwright SauceDemo

Playwright automation tests for SauceDemo (https://www.saucedemo.com), written in JavaScript.

## What's covered
- Login: valid, invalid, empty fields and locked out user
- Cart: add a product and remove it
- Checkout: complete end-to-end order
- Sort: price low to high

## How it's organised
- `tests/` has each scenario written two ways: with CSS locators, and with Playwright's special locators (getByRole, getByText, getByPlaceholder)
- `pageobjects/` has the page object model files for Login, Cart, Checkout and Sort, in both styles. The special-locator versions end with SL.
- A GitHub Actions workflow runs the tests on every push.

## Run it
    npm install
    npx playwright install
    npx playwright test

## Tech
Playwright, JavaScript, Page Object Model, GitHub Actions