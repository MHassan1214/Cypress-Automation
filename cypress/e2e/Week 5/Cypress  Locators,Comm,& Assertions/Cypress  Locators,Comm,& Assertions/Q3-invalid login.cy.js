describe('Login Page Tests', () => {
    const validUsername = 'student';
    const validPassword = 'Password123';
    const invalidUsername = 'incorrectUser';
    const invalidPassword = 'incorrectPassword';
    const loginUrl = 'https://practicetestautomation.com/practice-test-login/';

    it('should show an error message for invalid credentials and log in successfully with valid credentials', () => {
      // Visit the login page
    cy.visit(loginUrl);
    
      // Test invalid login
    cy.get('input[name="username"]').type(invalidUsername);
    cy.get('input[name="password"]').type(invalidPassword);
    cy.get('button[type="submit"]').click();

      // Verify error message
    cy.get('.error').should('be.visible').and('have.text', 'Your username is invalid!');

      // Test valid login
    cy.get('input[name="username"]').clear().type(validUsername);
    cy.get('input[name="password"]').clear().type(validPassword);
    cy.get('button[type="submit"]').click();

      // Verify successful login
    cy.url().should('include', 'practicetestautomation.com/logged-in-successfully/');
    cy.contains('Congratulations').should('be.visible');
    cy.get('button').contains('Log out').should('be.visible');
    });

});