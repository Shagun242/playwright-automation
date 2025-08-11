import { test, expect } from '@playwright/test'
test("signup form", async ({page}) =>{
    await page.goto("https://freelance-learn-automation.vercel.app/signup");
    await page.getByPlaceholder('Name').fill('Shagun Singhal')
    await page.getByPlaceholder('Email').fill("sha123@gmail.com")
    await page.getByPlaceholder('Password').fill('SHAGUN123')
    await page.waitForTimeout(2000)
    await page.locator("//label[contains(text(),'Interview')]/preceding::input[1]").check()
    await page.locator("//label[contains(text(),'Playwright')]/preceding::input[1]").check()
    await page.waitForTimeout(2000)
    await page.locator('#gender2').check()
    const stateDD = await page.locator('#state')
    await stateDD.selectOption({value : 'Delhi'})
    await page.waitForTimeout(2000)
    const multiSelectDD = await page.locator('#hobbies')
    await multiSelectDD.selectOption(['Reading', 'Dancing'])
    await page.waitForTimeout(2000)
    await page.getByRole('button', { name: 'Sign Up' }).click();
    await page.waitForTimeout(2000)
    const success = await page.locator("//div[@role='alert']//div[2]").innerText()
    await expect(success).toContain('Signup successfully, Please login!')
    const currentUrl = await page.url();
    await expect(page).toHaveURL('https://freelance-learn-automation.vercel.app/login');
})