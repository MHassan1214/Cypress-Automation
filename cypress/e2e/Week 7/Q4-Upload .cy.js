import 'cypress-file-upload';
// require('cypress-file-upload');

// File upload Test

describe('File Upload Test', () => {
    it('Uploads a sample image file', () => {
      cy.visit('https://practice-automation.com/file-upload/');
      
      // cy.get('input[type="file"]').attachFile('example.jpg');
  
      // Submit if required (depends on actual form behavior)
      // cy.get('form').submit(); // Uncomment if there's a submit button
  
      // Verify upload success message or confirmation (adjust selector/message)
    //   cy.contains('Your message has been sent').should('exist'); // Example
    });
  });
  
  // File Download Test

  // const downloads files= Cypress.config('downloadsFolder');

// describe('File Download Test', () => {
//   it('Downloads a PDF file and verifies it exists', () => {
//     cy.visit('https://practice-automation.com/file-download/');

//     // Trigger download
//     cy.contains('Sandbox Download Form - .pdf')
//       .parent()
//       .contains('Download')
//       .click();

//     // Wait and verify file exists
//     const downloadedFilename = `${downloadsFolder}/sandbox-download-form.pdf`;
//     cy.readFile(downloadedFilename, { timeout: 10000 }).should('exist');
//   });

//   it('Downloads a password-protected DOCX file', () => {
//     cy.visit('https://practice-automation.com/file-download/');

//     // Enter password and download
//     cy.window().then((win) => {
//       win.prompt = () => 'automateNow'; // Simulate password entry
//     });

//     cy.contains('Sandbox Download Form - .docx')
//       .parent()
//       .contains('Download')
//       .click();

//     const downloadedFilename = `${downloadsFolder}/sandbox-download-form.docx`;
//     cy.readFile(downloadedFilename, { timeout: 10000 }).should('exist');
//   });
// });