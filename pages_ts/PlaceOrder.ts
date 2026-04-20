import {type Page, type Locator} from '@playwright/test';
export class PlaceOrder{
       page : Page;
       displayedEmail:Locator;
       selectCountry:Locator;
       placeORderBtn:Locator;
    constructor(page:Page){
        this.page = page;
        this.displayedEmail = this.page.locator("label[type=text]");
        this.selectCountry = this.page.getByPlaceholder("Select Country");
        this.placeORderBtn = this.page.getByText("Place Order");
        


    }

    

    async getCountrySelected(country:any){
        await this.selectCountry.pressSequentially("ind");
        await this.page.getByRole("button",{name:""+country+""}).nth(1).click();

    }

    async placeOrder(){
        await this.placeORderBtn.click();
        await this.page.waitForLoadState("networkidle");
    }

      
        
        
}
