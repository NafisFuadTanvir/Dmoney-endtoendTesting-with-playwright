import {Page} from '@playwright/test';

export class CreateUser{
    constructor(private page:Page){}

    async create(name:string, email:string, password:string, phone:string, nid:string){
    await this.page.getByRole("link", { name: "Create User" }).click();
    await this.page.getByRole("textbox", { name: "Name" }).fill(name);
    await this.page.getByRole("textbox", { name: "Email" }).fill(email);
    await this.page.getByRole("textbox", { name: "Password" }).fill(password);
    await this.page.getByRole("textbox", { name: "Phone Number" }).fill(phone);
    await this.page.getByRole("textbox", { name: "NID" }).fill(nid);
    await this.page.getByLabel("", { exact: true }).click();
    await this.page.getByRole("option", { name: "Customer" }).click();
    await this.page.getByRole("button", { name: "Create User" }).click();

    }
}