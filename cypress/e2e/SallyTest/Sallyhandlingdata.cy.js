// /<reference types="Cypress"/>

describe("Handling data test", () => {
  it("Calculate and assert teh total age of all users", () => {
    cy.visit("https://www.webdriveruniversity.com/");
    cy.get("#data-table")
      .scrollIntoView()
      .invoke("removeAttr", "target")
      .click({ force: true });

    let sumOfAge = 0;
    cy.get("#t01")
      .find("tbody")
      .children()
      //   .not(":first-child")
      .get("tr td:nth-child(3)")
      .each(($el, index, list) => {
        let age = Number($el.text());
        if (!isNaN(age)) {
          sumOfAge += age;
        }
      })
      .then(() => {
        cy.log("total age of people " + sumOfAge);
      });
  });

  it("Calculate and assert the age of a given user", () => {
    cy.visit("https://www.webdriveruniversity.com/");
    cy.get("#data-table")
      .scrollIntoView()
      .invoke("removeAttr", "target")
      .click({ force: true });

    cy.get("#t01 tr td:nth-child(2)").each(($el, index, $list) => {
      const hisName = $el.text();
      if (hisName.includes("Woods")) {
        cy.get("#t01 tr td:nth-child(2)")
          .eq(index)
          .next()
          .then((age) => {
            expect(hisAge).to.equal("80");
          });
      }
    });
  });
});
