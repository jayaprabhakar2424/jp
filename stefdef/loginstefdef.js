const{Given,When,Then} = require("@cucumber/cucumber");
const{Trends} = require("../pages/loginpage");
const data = require("../testdata/data.json");
let obj;
Given('user is on the login page of the application,', async function () {
       obj =  new Trends(this.page);
       await obj.navigator(data.url); 
      });
       When('user enters the valid userName,valid Password and clicks the login button', async function () {
       await obj.login(data.username,data.password);
      });
       Then('user will navigate to the Search Hotel page', async function () {

       await obj.navigateSearch();
      });
       When('user enters the {string}, valid {string} and clicks the login button', async function (string, string2) {
       await obj.login(username,password);
      });
       Then('user will sees the error message.', async function () {
       await expect(this.page).toHaveTitle("Adactin.com - Hotel Reservation System");
      });
