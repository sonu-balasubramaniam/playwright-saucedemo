class LoginPage {

constructor(page) {  
    
    this.page = page;
    this.username = page.locator('#user-name');
    this.password = page.locator('#password');
    this.loginButton = page.locator('#login-button');
}

async login(userName, passWord) {
  await this.username.fill(userName);
  await this.password.fill(passWord);
  await this.loginButton.click();
}
}

module.exports = { LoginPage };