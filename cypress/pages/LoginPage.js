import BasePage from "./BasePage";

class LoginPage extends BasePage {

    selectors = {
        email: "input[data-qa='login-email']",
        password: "input[data-qa='login-password']",
        loginButton: "button[data-qa='login-button']",
        loggedUser: "a:contains('Logged in as')",
        errorMessage: "p[style='color: red;']"
    };

    login(email, password) {
        this.type(this.selectors.email, email);
        this.type(this.selectors.password, password);
        this.click(this.selectors.loginButton);
    }

    validateSuccessfulLogin() {
    cy.contains("Logged in as", { timeout: 10000 })
      .should("be.visible");

    }

    validateErrorMessage(message) {
        this.get(this.selectors.errorMessage)
            .should("have.text", message);
    }

}

export default new LoginPage();