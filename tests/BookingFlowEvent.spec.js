const {test,expect}=require("@playwright/test")

test("@Web Booking flow",async({page})=>{
   /* What you are testing: Create a brand new event from the admin panel, 
   then complete a booking for that event, and finally verify the seat count drops by exactly 1.
   */
    
    const Base_Url ="https://eventhub.rahulshettyacademy.com";
    page.goto(Base_Url);
    const email = "veeru@gmail.com";
    const password = "Veeru@123";
    const eventTitle = "Rajam Cricket Tournment";
    const description = "Enjoy Cricket from kids to men and touch heaven"
    const city = "Hyderabad";
    const location = "SRT-1093";
    const price = "100";
    const seats ="200";
    await login(page,email,password);
    await page.waitForLoadState("networkidle");
    expect(await page.getByText("Browse Events").first().isVisible()).toBeTruthy();
    await page.getByRole("button",{name:"Admin"}).click();
    await page.getByRole("link",{name:"Manage Events"}).first().click();
    await page.getByPlaceholder("Event title").fill(eventTitle);
    await page.getByPlaceholder("Describe the event…").fill(description);
    await page.getByLabel("Category").selectOption("Sports");
    await page.getByLabel("City").fill(city);
    await page.getByLabel("Venue").fill(location);
   // const locator = page.locator("#event-date-\\&-time");
    // Use [id='...'] to avoid backslash escaping issues
   const locator = page.locator("[id='event-date-&-time']");
   const dateTime = "2026-04-24T11:14";

    await locator.fill(`${dateTime}`);
    await page.getByLabel("Price").fill(price);
    await page.getByLabel("Total Seats").fill(seats);
    await page.getByRole("button",{name:"Add Event"}).click();
    //expect(await page.getByText("Event created!").isVisible()).toBeTruthy();
    await page.pause();
    await page.getByRole("link",{name:"Events"}).first().click();
    const cards = page.locator("#event-card");
    await cards.first().waitFor();
    await page.getByPlaceholder("Search events, venues…").pressSequentially("Rajam");
    const bool =await page.getByText(eventTitle).first().isVisible();
    expect(bool).toBeTruthy();
    const seatsBeforeBooking = (await page.locator(".text-emerald-600").first().textContent()).split(" ")[0];
    console.log(Number(seatsBeforeBooking));
    await page.pause();
    await page.getByRole("link",{name:"Book Now"}).first().click();
    const ticketCount =Number(await page.locator("#ticket-count").textContent());
    expect(ticketCount===1).toBeTruthy();
    await page.getByPlaceholder("Your full name").fill("King1");
    await page.getByPlaceholder("you@email.com").fill("King1@gmail.com");
    await page.getByLabel("Phone Number").fill("9550096574");
    await page.getByRole("button",{name:"Confirm Booking"}).click();
    const bookingref = page.locator(".booking-ref").first();
    await bookingref.waitFor();
    const bookingId = (await bookingref.textContent()).trim();
    console.log(bookingId);
    await page.getByRole("button",{name:"View My Bookings"}).click();
    await page.waitForLoadState("networkidle");
    await expect(page).toHaveURL(Base_Url + "/bookings");
    const loc1 = page.getByTestId('booking-card');
    await loc1.first().waitFor();
    const bookingId2 =(await loc1.first().locator(".booking-ref").textContent()).trim();
    expect(bookingId).toBe(bookingId2);
    const title2 = (await loc1.first().locator(".mb-1").textContent()).trim();
    expect(eventTitle).toBe(title2);
    await page.pause();
    await page.getByRole("link",{name:"Events"}).first().click();
    await cards.first().waitFor();
    await page.getByPlaceholder("Search events, venues…").pressSequentially("Rajam");
    const bool2 =await page.getByText(eventTitle).first().isVisible();
    expect(bool2).toBeTruthy();
    await page.pause();
    const seatsAfterBooking = (await page.locator(".text-emerald-600").first().textContent()).split(" ")[0];
    console.log(Number(seatsAfterBooking));
    expect(Number(seatsAfterBooking)).toBe(Number(seatsBeforeBooking) - 1);


});

async function login(page,email,password){
    await page.getByPlaceholder("you@email.com").fill(email);
    await page.locator("#password").fill(password);
    await page.getByRole("button",{name:"Sign In"}).click();
}

