// /<reference types="Cypress"/>

describe("test radio buttons and check boxes against  webdriveruni", () => {
  it("radio buttons testing", () => {
    cy.visit("https://www.webdriveruniversity.com/");
    cy.get("#dropdown-checkboxes-radiobuttons")
      .invoke("removeAttr", "target")
      .click({ force: true });

    cy.get("input[value= 'option-1']").check();
    cy.get("input[value= 'option-1']").should("be.checked");
    cy.get("input[value= 'option-3']").uncheck();
    cy.get("input[value= 'option-3']").should("not.be.checked");
  });

  it("multiple checkboxes", () => {
    cy.visit("https://www.webdriveruniversity.com/");
    cy.get("#dropdown-checkboxes-radiobuttons")
      .invoke("removeAttr", "target")
      .click({ force: true });
    //note: when choosing multiple checkbox, check the inputs' values here
    cy.get("input[type='checkbox']")
      .check(["option-1", "option-2", "option-3", "option-4"])
      .should("be.checked");
  });

  it("radio buttons testing", () => {
    cy.visit("https://www.webdriveruniversity.com/");
    cy.get("#dropdown-checkboxes-radiobuttons")
      .invoke("removeAttr", "target")
      .click({ force: true });
    //choose green button to be checked
    cy.get("input[value='green']").check().should("be.checked");
  });

  it("dropdown testing", () => {
    cy.visit("https://www.webdriveruniversity.com/");
    cy.get("#dropdown-checkboxes-radiobuttons")
      .invoke("removeAttr", "target")
      .click({ force: true });

    cy.get(".dropdown-menu-lists").as("dropdown");
    cy.get("@dropdown")
      .get("#dropdowm-menu-1")
      .select("SQL") // select the value, or text
      .should("have.value", "sql")
      .contains("SQL");
    cy.log(
      "Can use text or value or number to select dropdown menu. Test done."
    );
  });
});
