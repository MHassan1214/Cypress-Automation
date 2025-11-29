describe("Modal Window Visibility Test", () => {

    it("Checks modal visibility behavior", () => {
  
      // STEP 1: Visit the page
      cy.visit("https://demoqa.com/modal-dialogs");
  
      // STEP 2: Check modal is NOT visible initially
      cy.get("#example-modal-sizes-title-lg").should("not.exist");
      cy.get(".modal-content").should("not.exist");
  
      // STEP 3: Click the button to open the modal
      cy.get("#showLargeModal").click();
  
      // STEP 4: Verify modal becomes visible
      cy.get(".modal-content").should("be.visible");
      cy.get("#example-modal-sizes-title-lg")
        .should("be.visible")
        .and("contain", "Large Modal");
    });
  
  });
  