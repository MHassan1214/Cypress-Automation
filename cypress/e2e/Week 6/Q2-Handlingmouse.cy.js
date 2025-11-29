describe('Testing Different Types of Alerts', () => {
  it('Handles alert, confirmation, and prompt alerts', () => {
    cy.visit('https://vinothqaacademy.com/alert-and-popup/');

    // Handling Simple Alert
    // cy.on('window:alert', (txt) => {
    //   expect(txt).to.eq('i am an alart box'); // Expected alert text
    // });
// cy.get('.elementor-element-fc8696a > .elementor-widget-wrap > .elementor-element > .elementor-widget-container > center > button').click()

// cy.get("#demotwo").should("have.text","You clicked on OK!")
    // Handling Confirmation Alert
    // cy.get('.elementor-element-01aedcf > .elementor-widget-wrap > .elementor-element > .elementor-widget-container > center > button').click(); // Update according to actual button ID
    // cy.on('window:confirm', (txt) => {
    //   expect(txt).to.equal('Confirm pop up with OK and Cancel button'); // Expected confirmation text
    //   return true; // Accept the alert
    
    // });
    // cy.get("#demo").should('have.text','You clicked on OK!')

    // Handling Prompt Alert
    cy.get('.elementor-element-d0c9145 > .elementor-widget-wrap > .elementor-element > .elementor-widget-container > center > button').click(); // Update according to actual button ID
    cy.window().then((win) => {
      cy.stub(win, 'prompt').returns('Yes/No'); // Your input text
    });
    cy.get("#demoone").should('have.text','Thanks for Liking Automation')
  });
});