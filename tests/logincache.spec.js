const{test,expect}=require('@playwright/test');
let webcontext;
test.beforeAll( async({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    const email = 'chintogowda@gmail.com';
    await page.goto('https://rahulshettyacademy.com/client');
    await page.locator('#userEmail').fill(email);
    await page.locator('#userPassword').fill('Chaitanya@1');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect.poll(async () => {
        return page.evaluate(() => localStorage.getItem('token'));
    }).toBeTruthy();
    const logincache = await context.storageState({path: 'state.json'});
    webcontext = await browser.newContext({storageState: logincache});
    await context.close();
})
test('testcase01', async({})=>
{
    const page = await webcontext.newPage();
    const products = page.locator('.card-body')
    const productName = 'ADIDAS ORIGINAL';
    await page.goto('https://rahulshettyacademy.com/client/#/dashboard/dash');
    await expect(page).toHaveURL('https://rahulshettyacademy.com/client/#/dashboard/dash');
    await products.first().waitFor();
    console.log(await products.locator('b').allTextContents());
    //await page.pause();
})