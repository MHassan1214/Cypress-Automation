describe("Test Hooks", () => {
  // Before all tests — Login once
  before(() => {
    cy.visit("https://evangadi.com/auth/login");

    // Enter Email
    cy.get(
      ":nth-child(1) > div > ._input__container_i8yxx_1 > ._input_i8yxx_1"
    ).type("mahassan3@gmail.com");

    // Enter Password
    cy.get(
      ":nth-child(2) > div > ._input__container_i8yxx_1 > ._input_i8yxx_1"
    ).type("Nure402138", { log: false }); // hide password in logs

    // Click Login Button
    // cy.get(".btn.btn-primary").click();
    cy.get('._btn-primary_1dtki_1').click();
    // Verify login successful
    cy.url().should("include", "/home");
    cy.contains("Welcome").should("be.visible");
  });

  // Example test 1
  it("Should display user homepage after login", () => {
    cy.url().should("include", "/home");
    cy.contains("Welcome").should("be.visible");
  });

  // Example test 2
  it("Should navigate to community page", () => {
    cy.contains("Community").click();
    cy.url().should("include", "/community");
  });

  // After all tests — Logout
  after(() => {
    // Click profile dropdown
    cy.get(".dropdown-toggle").click();

    // Click logout
    cy.contains("Logout").click();

    // Verify user is logged out
    cy.url().should("include", "/login");
  });
});





