import { Given, When, Then, setDefaultTimeout } from "@cucumber/cucumber";

import { expect } from "@playwright/test";
import { fixture } from "../../hooks/pageFixture";

Given('Search for an iphone {string}', async function (iphoneName) {
   
    await fixture.page.type("input[name='field-keywords']", iphoneName);
    await fixture.page.click("input[id='nav-search-submit-button']");
    await fixture.page.waitForLoadState();
});

Then('user add the iphone to the cart', async function () {
   
    const isVisible = await fixture.page.locator("//h2[contains(@aria-label,'iPhone 17 Pro')]").first().isVisible();
    if (isVisible) {
        await fixture.page.click("//button[contains(text(),'Add to cart')]");
      
    }
});


Then('validate the cart count is {string}', async function (count) {
     await fixture.page.waitForTimeout(2000)
    const cartCount = await fixture.page.locator("//span[@id='nav-cart-count']").innerText();
    console.log("Cart count is: " + cartCount);
    expect((cartCount)).toBe(count);
    await fixture.page.locator("(//span[contains(text(),'Cart')])[2] ").click();
});
Then('validate the sign in screen', async function () {

    await fixture.page.locator("//input[@name='proceedToRetailCheckout']").click();
    await fixture.page.waitForTimeout(1000)
    // await fixture.page.locator("//span[@class='nav-cart-icon nav-sprite']").click();
    // await fixture.page.waitForTimeout(1000)
    await expect(fixture.page.locator("//h1[contains(text(),'Sign in or create account')]")).toBeVisible();
});
