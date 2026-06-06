import { test, expect} from '@playwright/test';
test('first test for browser launch',async ({browser})=>{
const context=await browser.newContext();
const page=await context.newPage();
await page.goto("http://www.google.com");
console.log(await page.title());
await expect(page).toHaveTitle("Google");
page.close();
});
test('second test for browser launch',async ({browser})=>{
const context=await browser.newContext();
const page=await context.newPage();
await page.goto("http://www.facebook.com");
page.close();
});