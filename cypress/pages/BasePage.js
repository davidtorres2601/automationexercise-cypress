class BasePage {

    // Navega a una URL
    visit(url) {
        cy.visit(url);
    }

    // Hace clic sobre un elemento
    click(locator) {
        cy.get(locator).click();
    }

    // Limpia y escribe en un input
    type(locator, text) {
    cy.get(locator).clear();

    if (text !== "") {
        cy.get(locator).type(text);
    }
}

    // Devuelve un elemento para realizar validaciones
    get(locator) {
        return cy.get(locator);
    }

}

export default BasePage;