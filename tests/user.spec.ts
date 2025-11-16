import { test, expect, Page } from "@playwright/test";
import { Loginpage } from "../page/Loginpage";
import { getLastUser } from "../utils/utils";

test("user can login with valid credentials", async ({ page }) =>{
await page.goto("https://dmoneyportal.roadtocareer.net/login");
const loginpage= new Loginpage(page)
const userData=getLastUser("./resources/users.json")
await loginpage.login(userData.email,userData.password)

})