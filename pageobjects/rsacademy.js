const exceljs = require('exceljs');
class Loginpage
{
    constructor(page)
    {
        this.page = page;
        this.username = page.locator('input[type="email"]');
        this.password = page.locator('input[type="password"]');
        this.submit = page.locator('#login');
    }
    async navigateToLoginPage()
    {
        await this.page.goto('https://rahulshettyacademy.com/client');
    }
    async validateLogin(username, password)
    {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.submit.click();
    }
    async userdatafetch()
    {
        const workbook = new exceljs.Workbook();
        await workbook.xlsx.readFile('D:\\ProjectOne\\utils\\test.xlsx');
        const worksheet = workbook.getWorksheet('Sheet1');
        const row = worksheet.getRow(2);
        return { username: row.getCell(1).value, password: row.getCell(2).value };
    }
}
module.exports = { Loginpage };