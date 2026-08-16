const {test} = require('@playwright/test');


test.only('Page Playwright Test', async function({page})
{
   await page.goto('https://www.facebook.com/');
   const title = await page.title();
   console.log(title);

    //Isud sa Utok getBy Functions specially getByRole

   await page.getByRole('textbox',{ name: 'Email' }).fill('Ryan');
   await page.getByRole('textbox',{ name: 'Password' }).fill('Yap');
    await page.getByRole('button', { name: 'Log in' }).click();

});