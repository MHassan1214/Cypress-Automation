describe('Dropdown Option Selection Test', () => {
    it('passes', () => {

    // Visit the page
    cy.visit(' https://rahulshettyacademy.com/AutomationPractice/')

    // Locate the dropdown element.
    // Select an option from the dropdown by (visible text or value or index).
    // Verify that the selected option is displayed correctly in the dropdown.
    cy.get('#dropdown-class-example').select("option2").should('have.value','option2')  
    cy.get('#dropdown-class-example').select("Option3")

})
})