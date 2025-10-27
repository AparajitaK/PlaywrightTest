import { Given, When, Then } from "@cucumber/cucumber";
import RegisterPage from "../../pages/registerPage";
import { fixture } from "../../hooks/pageFixture";
import Assert from "../../helper/wrapper/assert";
import * as data from "../../helper/util/test-data/registerUser.json";

let registerPage: RegisterPage;
let assert: Assert;
Given('userNavigates to the amazon app',async function () {
 //  await fixture.page.goto("https://www.amazon.in/", { waitUntil: 'networkidle' });
   await registerPage.navigateToAmazon()
   fixture.logger.info("Navigated to the Amazon app");
});
Given('User navigates to the application', async function () {
    await fixture.page.goto(process.env.BASEURL);
    fixture.logger.info("Navigated to the application")
})



Given('I navigate to the register page', async function () {
    registerPage = new RegisterPage(fixture.page);
    assert = new Assert(fixture.page);
    await registerPage.navigateToRegisterPage();
});

When('I created a new user', async function () {
    const username = data.userName + Date.now().toString();
    await registerPage.registerUser(data.firstName, data.lastName,
        username, data.password, data.confirmPassword, "f");
});

Then('I confirm user registration is success', async function () {
    await registerPage.registrationSuccess();
     await assert.assertURL("https://bookcart.azurewebsites.net/login");
    
});