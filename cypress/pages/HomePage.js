import BasePage from "./BasePage";

class HomePage extends BasePage {

    selectors = {
        signupLogin: 'a[href="/login"]',
        logout: 'a[href="/logout"]'
    };

    open() {
        this.visit("/");
    }

    goToLogin() {
        this.click(this.selectors.signupLogin);
    }

    logout() {
        this.click(this.selectors.logout);
    }

}

export default new HomePage();