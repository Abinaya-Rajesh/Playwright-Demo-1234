const { Given, When, Then, Before, After, setDefaultTimeout } = require("@cucumber/cucumber")
const { chromium } = require("playwright")

setDefaultTimeout(60 * 1000)

let browser
let page

Before(async function() {
    // Launch Chromium in headed mode so the browser opens visibly.
    // Set headless: false to observe the login test running.
    browser = await chromium.launch({ headless: false })
    page = await browser.newPage()
    page.setDefaultNavigationTimeout(30 * 1000)
    this.page = page
})

After(async function() {
    if (browser) {
        await browser.close()
    }
})

Given("user is on Amazon page", async function() {
    await page.goto("https://the-internet.herokuapp.com/login", {
        timeout: 30000,
        waitUntil: "load"
    })
})

When("user enter valid user name", async function() {
    await page.fill("//input[@id='username']", "tomsmith")
})

Then("user enter valid password", async function() {
    await page.fill("//input[@id='password']", "SuperSecretPassword!")
})

Then("user clicked on sing in button", async function() {
    await page.click("//button[@type='submit']")
})

Then("user shhould land on Amzon as a member", async function() {
    await page.waitForURL("**/secure", { timeout: 5000 })
    const flashMessage = await page.textContent("#flash")
    if (!flashMessage || !flashMessage.includes("You logged into a secure area!")) {
        throw new Error("Login did not succeed")
    }
})