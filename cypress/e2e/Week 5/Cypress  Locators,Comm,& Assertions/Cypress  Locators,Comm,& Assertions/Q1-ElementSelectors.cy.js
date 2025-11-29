
describe("Locating elements with different selectors", () => {
  
    it("Demonstrates ID, class, and attribute selectors", () => {
      cy.visit("https://rahulshettyacademy.com/angularpractice/");
      cy.get('form.ng-untouched > :nth-child(1)').type("John Doe"); 
      cy.get(".form-control").eq(1).type("john@example.com");
  
      cy.get('input[placeholder="Password"]').type("MySecret123");
      // Using an attribute such as placeholder
 cy.get('input[type="submit"]').click();
    });
  });


