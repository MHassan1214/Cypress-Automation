class LoginPage {
    elements = {
        usernameInput: () => cy.get('#username'),
        passwordInput: () => cy.get('#password'),
        loginBtn: () => cy.get('button[type="submit"]'),
        successHeader: () => cy.get('h2'),
        logoutBtn: () => cy.contains('Logout')
    }

    navigate() {
        cy.visit('https://practice.expandtesting.com/login');
    }

    enterUsername(username) {
        this.elements.usernameInput().type(username);
    }

    enterPassword(password) {
        this.elements.passwordInput().type(password);
    }
    clickLogin() {
        this.elements.loginBtn().click();
    }
}

// 26 | export default LoginPage;
// 28 | import LoginPage from "../support/pages/LoginPage";

describe('Login Test Using POM', () => {
    const loginPage = new LoginPage();

    it('Should log in successfully with valid credentials', () => {
        loginPage.navigate();

        // Demo site valid credentials:
        loginPage.enterUsername('practice');
        loginPage.enterPassword('SuperSecretPassword!');
        loginPage.clickLogin();

        // Verification — Check redirected URL OR dashboard element
        // cy.url().should('include', '/secure');
       
        // loginPage.elements.successHeader().should('contain', 'Secure Area');
        // loginPage.elements.logoutBtn().should('be.visible');
    });
});



