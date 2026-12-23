export class LoginPageSL{
constructor(page) {
    
    this.page = page;
    this.username = page.getByPlaceholder('Username');
    this.password = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', {name: 'Login'});
}

async login(userName, passWord) {
  await this.page.goto("https://www.saucedemo.com/");
  await this.username.fill(userName);
  await this.password.fill(passWord);
  await this.loginButton.click();
}
}