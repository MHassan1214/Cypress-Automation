
describe('template spec', () => {
    it('passes', () => {
cy.visit('https://practicetestautomation.com/practice-test-login/') 
cy.get('#username').type('incorrectUser ')
cy.get('#password').type("Password123")
cy.get('#submit').click("")

cy.get('#username').type('student ')
cy.get('#password').type("password123")
cy.get('#submit').click("")

cy.get('#username').type('student')
cy.get('#password').type("Password123")
cy.get('#submit').click("")

    })
})
    
;
