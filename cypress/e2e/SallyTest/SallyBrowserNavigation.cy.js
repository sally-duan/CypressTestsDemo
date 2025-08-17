// /<reference types="Cypress"/>

describe("Browser navigation", () => {
  it("Confirming with proper change cypress can open two different domains", () => {
    cy.visit("https://www.webdriveruniversity.com");

    cy.get("#contact-us").invoke("removeAttr", "target").click({ force: true });
    cy.url().should("include", "contactus");
    cy.go("back");
    cy.url().should("include", "https://www.webdriveruniversity.com");
    cy.reload();
    cy.go("forward");
    cy.url().should("include", "contactus");
    cy.go("back");
    cy.get("#login-portal")
      .invoke("removeAttr", "target")
      .click({ force: true });
    cy.url().should("include", "Login-Portal");
    cy.log("browser navigation from different urls is done");
  });
});
