describe('Bookstore cart functionality', () => {
    const baseUrl = 'https://practice.expandtesting.com/bookstore';
    const cartUrl = `${baseUrl}/cart`;
  
    // beforeEach: make sure we start from the homepage with an empty cart
    beforeEach(() => {
      // 1) Visit home / book list
      cy.visit(baseUrl);
  
      cy.visit(cartUrl);
   
      cy.get('body').then(($body) => {
        if ($body.find('button:contains("Remove")').length) {
          // remove all items
          cy.get('button:contains("Remove")').each(($btn) => {
            cy.wrap($btn).click();
          });
        }
      });
  
      // Confirm cart is empty after cleanup
      cy.contains('No items in carts').should('be.visible');
  
      // Return to homepage ready for the test
      cy.visit(baseUrl);
    });
  
    it('starts with an empty cart', () => {
      // Visit cart to verify it's empty
      cy.visit(cartUrl);
  
      // Check for the empty cart message
      cy.contains('No items in carts').should('be.visible');
  
      // Optionally assert there are no item rows
      // cy.get('table tr').should('have.length', 1); 
      // assuming table header row only; adjust if different structure
    });
  
    it('adds a book and updates item count correctly', () => {
      // 1) On homepage, add the first available book to the cart
      
      cy.contains('Add To Cart').first().click();
  
      // 2) Go to cart page and verify one item present
      cy.visit(cartUrl);
  
      // Confirm the cart no longer shows the empty message
      cy.contains('No items in carts').should('not.exist');
  
      
      cy.get('table tbody tr').should('have.length', 1);
  
      
    });
  });