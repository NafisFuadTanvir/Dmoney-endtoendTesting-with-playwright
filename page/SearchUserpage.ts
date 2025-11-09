import {Page} from '@playwright/test';

export class SearchUserpage{
    constructor(private page: Page){ }

    async SearchUser(userId:string){
        await this.page.getByRole("link", { name: "User List" }).click();
            await this.page.locator(".MuiSelect-select").first().click();
            await this.page.getByRole("option", { name: "All Users" }).press("ArrowDown");
            await this.page.getByRole("option", { name: "Search by ID" }).press("Enter");
            await this.page.getByRole("textbox", { name: "Enter User ID" }).click();
            await this.page.getByRole("textbox", { name: "Enter User ID" }).fill(userId);
            await this.page.getByRole("button", { name: "Search" }).click();

    }

}