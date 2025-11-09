import { Page } from '@playwright/test';

export class Loginpage {
    constructor(private page: Page) { }

    async login(email: string, password: string) {
        await this.page.goto("https://dmoneyportal.roadtocareer.net/login");
        await this.page
            .getByRole("textbox", { name: "Email or Phone Number" })
            .fill(email);
        await this.page.getByRole("textbox", { name: "password" }).fill(password);
        await this.page.getByRole("button", { name: "LOGIN" }).click();
    }

}