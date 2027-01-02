const{test,expect}=require('@playwright/test');
test('testcase01', async({page})=>
{
    const products = page.locator('.card-body')
    const productName = 'ADIDAS ORIGINAL';
    const email = 'chintogowda@gmail.com';
    await page.goto('https://rahulshettyacademy.com/client');
    await page.locator('#userEmail').fill(email);
    await page.locator('#userPassword').fill('Chaitanya@1');
    await page.getByRole('button', { name: 'Login' }).click();
   
    await expect(page).toHaveURL('https://rahulshettyacademy.com/client/#/dashboard/dash');
    await products.first().waitFor();
    console.log(await products.locator('b').allTextContents());
    const pcount = await products.count();
    for(let i=0; i<pcount; ++i)
    {
        if(await products.nth(i).locator('b').textContent() === productName)
        {
            await products.nth(i).getByText("Add To Cart").click();
            break;
        }
    }
    await page.locator("[routerlink*='cart']").click();
    await page.locator('div li').first().waitFor();
    const bool = await page.locator('h3:has-text("ADIDAS ORIGINAL")').isVisible();
    await expect(bool).toBe(true);
    //await page.locator('text=Checkout').click();
    await page.locator("[placeholder*='Country']").pressSequentially("ind");
    const dropdown = page.locator('.ta-results');
    await dropdown.waitFor();
    const optionsCount = await dropdown.locator('button').count();
    for(let i=0; i<optionsCount; ++i)
    {
        const text = await dropdown.locator('button').nth(i).textContent();
        if(text.trim() === "India")
    {
        await dropdown.locator('button').nth(i).click();
        break;
    }
    }
    expect(page.locator('.user__name [type="text"]').first()).toHaveText(email);
    await page.locator('.action__submit').click();
    await expect(page.locator('.hero-primary')).toHaveText(' Thankyou for the order. ');  
    const orderId = await page.locator('.em-spacer-1 .ng-star-inserted').textContent();
    await page.locator('button[routerlink*="myorders"]').click();
    await page.locator('tbody').waitFor();
    const rows = page.locator('tbody tr');
    for(let i=0; i<await rows.count(); ++i)
    {
        const rowOrderId = await rows.nth(i).locator('th').textContent();
        if(orderId.includes(rowOrderId))
        {
            await rows.nth(i).locator('button').first().click();
            break;
        }
    }
    const orderIdDetails = await page.locator('.col-text').textContent();
    await expect(orderId.includes(orderIdDetails)).toBe(true);
    //await page.pause();
}
)