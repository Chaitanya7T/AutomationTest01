const {Loginpage} = require('./rsacademy');
class POmanager
{
    constructor(page)
    {
        this.page = page;
        this.loginpage = new Loginpage(page);
    }
    getLoginpage()
    {
        return this.loginpage;
    }
    async getLogindata()
    {
        return await this.loginpage.userdatafetch();
    }
}
module.exports = {POmanager};