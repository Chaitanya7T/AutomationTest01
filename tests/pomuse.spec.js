const {test} = require('@playwright/test');
const {POmanager} = require('../pageobjects/POmanager');

test('Login Test', async ({page}) => 
{
    const poManager = new POmanager(page);
    const loginpage = poManager.getLoginpage();
    const userdata = await poManager.getLogindata();
    await loginpage.navigateToLoginPage();
    await loginpage.validateLogin(userdata.username, userdata.password);
});
