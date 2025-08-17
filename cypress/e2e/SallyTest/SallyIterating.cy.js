describe("Iterating the group and take actions", () => {
  it("Log information of all hair care product", () => {
    cy.visit("https://automationteststore.com/");
    cy.get("a[href*='product/category&path=']").contains("Hair Care").click();
    cy.get(".fixed_wrapper>.fixed> .prdocutname").each(function (
      $el,
      index,
      $list
    ) {
      cy.log("Index: " + index + " :" + $el.text());
    });
    cy.log("loop thru collection test is done!");
  });

  it("Add specific product to basket", () => {
    cy.visit("https://automationteststore.com/");
    cy.get("a[href*='product/category&path=']").contains("Hair Care").click();
    //jquery way
    cy.get(".fixed_wrapper .prdocutname").each(function ($el, index, $list) {
             
      if ($el.text().includes("SEAWEED CONDITIONER")) {
        $el.click();
      }
    });

    //cypress way
    cy.contains(".fixed_wrapper .prdocutname", "Seaweed Conditioner").click();
    cy.log("loop thru and add seaweek condition into checkout box.");
  });
});
