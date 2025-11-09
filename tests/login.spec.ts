import { test, expect, Page } from "@playwright/test";
import { Loginpage } from "../page/Loginpage";
import { SearchUserpage } from "../page/SearchUserpage";
import { CreateUser } from "../page/CreateUser";

let page: Page;

test.beforeAll(async ({ browser }) => {
    page = await browser.newPage();
});

test.afterAll(async () => {
    await page.close();
});

test("admin can login successfully", async () => {
    await page.goto("https://dmoneyportal.roadtocareer.net/login");
    
    const loginpage= new Loginpage(page)
    await loginpage.login("admin@dmoney.com","1234")
    await expect(page.getByRole("banner")).toContainText("Admin Dashboard");
});

test("admin can search user from user list", async () => {
    const user= new SearchUserpage(page)
    await user.SearchUser("99075")
    await page.getByRole("button", { name: "View" }).click();
    await expect(page).toHaveURL(/.*\/users\/99075\/?/);

});

test("admin can create new user", async () => {
    const user= new CreateUser(page)
    await user.create("nafisssfuad","fuad1235@gmail.com","1234","01312345678","59075")

    
});
