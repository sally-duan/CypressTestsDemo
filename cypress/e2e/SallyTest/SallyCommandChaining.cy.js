// /<reference types="Cypress"/>

describe("Inspect items in automation test store", () => {
  it("Click on the first item by collection and its index", () => {
    cy.visit("https://automationteststore.com/");
    cy.get(
      'a[href="https://automationteststore.com/index.php?rt=product/product&product_id=50"]'
    )
      .eq(0)
      .click()
      .then(function (itemHeaderText) {
        console.log("selected the following item: " + itemHeaderText.text());
      });
    // cy.get('a[text= " Add to cart "]').click();
    cy.log("test is done!");
  });

  it("Click on the first item by class name ", () => {
    cy.visit("https://automationteststore.com/");
    cy.get(".prdocutname").eq(0).click();
    // cy.get('a[text=" Add to cart "]').click();
    cy.log("test is done!");
  });
});
