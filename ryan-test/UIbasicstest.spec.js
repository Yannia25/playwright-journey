const {test, expect,} = require('@playwright/test');
const {credentials} = require('./testData');


test('Correct Credentials Test', async function({page})
{
   await page.goto('https://www.facebook.com/');
   const title = await page.title();
   console.log(title);

//     Method	Use for GetBy
// getByRole('textbox', {...})
// getByLabel('Email')	
// getByPlaceholder('Enter email')	
// getByText('Log in')

   await page.getByRole('textbox',{ name: 'Email' }).fill(credentials.validEmail);
   await page.getByRole('textbox',{ name: 'Password' }).fill(credentials.validPassword);
   await page.getByRole('button', { name: 'Log in' }).click();


   await expect(page.getByText('Email')).toBeVisible(); // Checking for Invalid Email

});

test('Incorrect Email Test', async function({page})
{
   await page.goto('https://www.facebook.com/');
   const title = await page.title();
   console.log(title);

   await page.getByLabel('Email').fill(credentials.invalidEmail);
   await page.getByLabel('Password').fill(credentials.invalidPassword);
   await page.getByRole('button', {name: 'Log in'}).click();

    await expect (page.getByText('connected to an account')).toBeVisible();
});

test('Incorrect Password Test', async function({page})
{
   await page.goto('https://www.facebook.com/');
   const title = await page.title();
   console.log(title);

   await page.getByLabel('Email').fill(credentials.validEmail);
   await page.getByLabel('Password').fill(credentials.invalidPassword);
   await page.getByRole('button', {name: 'Log in'}).click();

    await expect (page.getByText('Incorrect Password')).toBeVisible();
});