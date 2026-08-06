import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from "../pages/HomePage";
import LoginPage from "../pages/LoginPage";

Given("el usuario se encuentra en la página Login", () => {
    HomePage.open();
    HomePage.goToLogin();
});

When("ingresa credenciales válidas", () => {
    cy.fixture("users").then((user) => {
        LoginPage.login(
            user.validUser.email,
            user.validUser.password
        );
    });
});

When("ingresa credenciales inválidas", () => {
    cy.fixture("users").then((user) => {
        LoginPage.login(
            user.invalidUser.email,
            user.invalidUser.password
        );
    });
});

Then('visualiza el mensaje "Logged in as"', () => {
    LoginPage.validateSuccessfulLogin();
});

Then('visualiza el mensaje de error "Your email or password is incorrect!"', () => {
    LoginPage.validateErrorMessage(
        "Your email or password is incorrect!"
    );
});

When("ingresa email vacío y contraseña válida", () => {
    cy.fixture("users").then((user) => {
        LoginPage.login(
            "",
            user.validUser.password
        );
    });
});

When("ingresa email válido y contraseña vacía", () => {
    cy.fixture("users").then((user) => {
        LoginPage.login(
            user.validUser.email,
            ""
        );
    });
});

When("no ingresa credenciales", () => {
    LoginPage.login("", "");
});

Then("permanece en la página Login", () => {
    cy.url().should("include", "/login");
});

Given("el usuario inició sesión", () => {
    HomePage.open();
    HomePage.goToLogin();

    cy.fixture("users").then((user) => {
        LoginPage.login(
            user.validUser.email,
            user.validUser.password
        );
    });

    LoginPage.validateSuccessfulLogin();
});

When("hace clic en Logout", () => {
    HomePage.logout();
});

Then("visualiza nuevamente la página Login", () => {
    cy.url().should("include", "/login");
});