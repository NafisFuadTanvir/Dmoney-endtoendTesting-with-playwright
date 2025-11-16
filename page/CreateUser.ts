import {Page} from '@playwright/test';
import { UserModel } from '../models/user.model';

export class CreateUser{
    constructor(private page:Page){}

    async create(usermodel:UserModel){
    await this.page.getByRole("link", { name: "Create User" }).click();
    await this.page.getByRole("textbox", { name: "Name" }).fill(usermodel.name);
    await this.page.getByRole("textbox", { name: "Email" }).fill(usermodel.email);
    await this.page.getByRole("textbox", { name: "Password" }).fill(usermodel.password);
    await this.page.getByRole("textbox", { name: "Phone Number" }).fill(usermodel.phone);
    await this.page.getByRole("textbox", { name: "NID" }).fill(usermodel.nid);
    await this.page.getByLabel("", { exact: true }).click();
    await this.page.getByRole("option", { name: "Customer" }).click();
    await this.page.getByRole("button", { name: "Create User" }).click();

    }
}