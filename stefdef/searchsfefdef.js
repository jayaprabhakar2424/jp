const{expect}=require('@playwright/test');
const{Given,When,Then} = require("@cucumber/cucumber");
const{Trends} = require("../pages/loginpage");
const{Search} = require("../pages/searchhotelpage.js");
const data = require("../testdata/data.json");
let obj;
let searchobj;
Given('the user must be logged in successfully', async function () {
          obj =   new Trends(this.page);
       await obj.navigator(data.url);  
       await obj.login(data.username,data.password);
         });

When('the user keys in the required details and clicks the search Button',async function () {
          searchobj=new Search(this.page);
          await searchobj.search(data.loc,data.hotel,data.roomno,data.indate,data.outdate,data.adultroom);
         });
         Then('the user will navigate to the Select hotel page', async function () {

           await expect(this.page).toHaveTitle("Adactin.com - Select Hotel");
         });