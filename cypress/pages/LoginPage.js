class LoginPage {
  usernameInput() {
    return cy.get("#user-name");
  }
  passwordInput() {
    return cy.get("#password");
  }
  loginButton() {
    return cy.get("#login-button");
  }
  errorMessage() {
    return cy.get(".error-message-container");
  }

  login(username, password) {
    this.usernameInput().clear().type(username);
    this.passwordInput().clear().type(password);
    this.loginButton().click();
  }
}

export const loginPage = new LoginPage();
