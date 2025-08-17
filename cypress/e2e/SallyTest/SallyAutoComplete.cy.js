// /<reference types="Cypress"/>

describe("test autocomplete against  webdriveruni", () => {
  it("Should choose one selection and url will have that selection", () => {
    cy.visit("https://www.webdriveruniversity.com/");
    cy.get("#autocomplete-textfield")
      .invoke("removeAttr", "target")
      .click({ force: true });

    cy.get("#myInput")
      .type("A")
      .get("#myInputautocomplete-list> *")
      .as("myChoices");
    cy.get("@myChoices").each(($el, index, $list) => {
      cy.log($el.text() + " ");

      if ($el.text() === "Avacado") {
        $el.click();
        cy.get("#submit-button").click();
        cy.url().should("include", "Avacado");
      }
    });
  });

  it("Use chaining tests format", () => {
    cy.visit("https://www.webdriveruniversity.com/");
    cy.get("#autocomplete-textfield")
      .invoke("removeAttr", "target")
      .click({ force: true });

    cy.get("#myInput").type("A");
    cy.get("#myInputautocomplete-list> *").as("myChoices");

    cy.get("@myChoices")
      .each(($el, index, $list) => {
        if ($el.text() === "Avacado") {
          $el.click(); //$el.trigger("click") for newer cypress
          cy.get("#submit-button").click();
          cy.url().should("include", "Avacado");
          cy.url().then((word) => {
            cy.log("The url is " + word);
          });
          cy.log("avacado case is done.");
        }
      })
      .then(() => {
        cy.get("#myInput").type("G");
        cy.get("#myInputautocomplete-list> *").each(($el, index, $list) => {
          if ($el.text() === "Grapes") {
            $el.click();
            cy.get("#submit-button").click();
            cy.url().then((word) => {
              cy.log("The url is " + word);
            });
            cy.url().should("include", "Grape");

            cy.log("Grape case is done");
          }
        });
      });
  });
});

/*
to get the suggested list you need the >*

*/
