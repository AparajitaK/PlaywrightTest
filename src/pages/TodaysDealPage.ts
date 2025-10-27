import { expect, Page } from "@playwright/test";
import PlaywrightWrapper from "../helper/wrapper/PlaywrightWrappers";
import { fixture } from "../hooks/pageFixture";

export default class TodaysDealPage {


    private base: PlaywrightWrapper;
  
      constructor(private page: Page) {
          this.base = new PlaywrightWrapper(page);
      }
  
     private ElementsLocator = {
       todaysDealTab: "a[href='/deals?ref_=nav_cs_gb']",
       amazonDevicesAndAccesoriesFilter: "//span[text()='Amazon Devices & Accessories']",
       amazonBasicsFilter: "//span[text()='Amazon Basics']",
       addToCartButton: "//button[@data-testid='add-to-cart-button']"


    }

    public  getTodaysDeals(){
         return fixture.page.locator(this.ElementsLocator.todaysDealTab).click();
    }

 

}
