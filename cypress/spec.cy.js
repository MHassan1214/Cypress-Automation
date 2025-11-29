// describe('template spec', () => {
//   it('passes', () => {
//     cy.visit('https://evangadi.com')
//   })
// })

// const { it } = require("mocha")
//     it('Sample Test', () => {
//         cy.visit('https://facebook.com')

//         cy.get('[data-testid="royal-email"]').type("@maria.com")
//         cy.get('[data-testid="royal-pass"]').type("123456")
//         cy.get('[data-testid="royal-login-button"]').click()
//     })
//     it("sample Test2",()=>{ 
//         cy.visit('https://www.evangadi.com/auth/login')
//         cy.get(':nth-child(1) > div > ._input__container_i8yxx_1 > ._input_i8yxx_1').type("mahassan3@gmail.com")
//             cy.get(':nth-child(2) > div > ._input__container_i8yxx_1 > ._input_i8yxx_1').type("Nure402138")
//             cy.get('._btn-primary_1dtki_1').click()
//     })
// const contactInfo = {
//   firstName: "James",
//   lastName: "Bond",
//   businessName: "Bond Company",
//   contactNumber: "(000) 000-0000",
//   email: "jbond@example.com",
//   address: {
//     streetAddress: "123 London Street",
//     streetAddressLine2: "Apt 2",
//     city: "London",
//     state: "Maryland",
//     postalCode: "20902"
//   }
// };

//   

//    Class selector - button with class="btn-success" (Submit button)
//   cy.get('.btn-success').click();
//     Attribute selector - input with name="email"
//     cy.get('input[name="email"]').type('john@example.com');
//   });
//  });

// describe('Modal Window Visibility Test - DEMOQA', () => {
//   it('Checks modal visibility before and after clicking the button', () => {
//     cy.visit('https://demoqa.com/modal-dialogs');

//      Modal should not be visible initially
//  cy.get('.modal-content').should('not.exist');

//  Click the button to open Small Modal
//      cy.get('#showSmallModal').click();

//  Now the modal should be visible
//    cy.get('.modal-content').should('be.visible');

// Close the modal
//  cy.get('#closeSmallModal').click();

// Modal should be gone again
//    cy.get('.modal-content').should('not.exist');
//   });
//  });