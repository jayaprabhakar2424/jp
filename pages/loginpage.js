const {expect}=require ("@playwright/test"); 
class Trends{
    constructor(page){
this.page = page
this.logo = page.getByAltText("AdactIn Group",{exact:true});
this.username1 =page.locator("#username");
this.password1 =page.locator("#password");
this.loginBtn =page.locator("#login");
this.forget=page.getByRole("link",{name:"Forget Password"});
this.text=page.locator('["login_register"]');
    }
async navigator(url){
    await this.page.goto(url);

}
async login(username,password){
 await this.username1.fill(username);
 await this.password1.fill(password);
 await this.loginBtn.click();
}
async navigateSearch(){
    await expect(this.page).toHaveTitle("Adactin.com - Search Hotel")
}
}
module.exports={Trends};
