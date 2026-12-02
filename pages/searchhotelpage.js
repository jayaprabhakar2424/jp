class Search{
    constructor(page){
        this.welcome=page.getByText("Welcome to Adactin Group of Hotels");
        this.location=page.locator("#location");
        this.hotels=page.locator("#hotels");
        this.roomno1=page.locator("#room_nos");
        this.indate1=page.locator("#datepick_in");
        this.outdate1=page.locator("#datepick_out");
        this.adultsroom1=page.locator("#adult_room");
        this.search1=page.locator("#Submit");
    }
    async search(loc,hotel,roomno,indate,outdate,adultsroom){
        await this.location.selectOption({value:loc});
        await this.hotels.selectOption({value:hotel});
        await this.roomno1.selectOption({label:roomno});
        await this.indate1.fill(indate);
        await this.outdate1.fill(outdate);
        await this.adultsroom1.selectOption({index:adultsroom});
        await this.search1.click();
    }
}
module.exports={Search};