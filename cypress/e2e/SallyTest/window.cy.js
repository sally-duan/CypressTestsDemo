/// <reference types="cypress" />

context("Window", () => {
  beforeEach(() => {
    // cy.visit("http://localhost:8080/commands/window");
  });

  xit("cy.window() - get the global window object", () => {
    // https://on.cypress.io/window
    cy.window().should("have.property", "top");
  });

  xit("cy.document() - get the document object", () => {
    // https://on.cypress.io/document
    cy.document().should("have.property", "charset").and("eq", "UTF-8");
  });

  xit("cy.title() - get the title", () => {
    // https://on.cypress.io/title
    cy.title().should("include", "Kitchen Sink");
  });
});
