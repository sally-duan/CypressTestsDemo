describe("Using alias and invoke function", () => {
  it("Use invole then alias test", () => {
    cy.visit("https://automationteststore.com/");
    cy.get("a[href*='product/category&path=']").contains("Hair Care").click();
    cy.contains(".fixed_wrapper .prdocutname")
      .eq(0)
      .invoke("text")
      .as("Sallyhairproduct");
    cy.get("@Sallyhairproduct").its("length").should("be.gt", 5);
    cy.get("@Sallyhairproduct").should("include", "Seaweed");

    cy.log("Invoke then Alias test is done!");
  });

  it("Use invole then alias test2", () => {
    cy.visit("https://automationteststore.com/");
    cy.get(".thumbnail").as("totalproducts");

    cy.get("@totalproducts").should("have.length", "16");
    cy.get("@totalproducts")
      .find(".productcart")
      .each((item) => {
        cy.wrap(item).invoke("attr", "title").should("include", "Add to Cart");
      })
      .then(() => {
        cy.log("Invoke then Alias test is done!");
      });
  });

  it("calculate all items price", () => {
    cy.visit("https://automationteststore.com/");
    cy.get(".thumbnail").as("totalproducts");
    cy.get("@totalproducts").should("have.length", "16");
    cy.get("@totalproducts")
      .find(".oneprice")
      .then(($elements) => {
        let sum = 0;
        $elements.each((index, el) => {
          const worth = el.innerText.replace(/[^0-9.]/g, "");
          //or el.innerText.split("$") to get rid of $
          const worthValue = parseFloat(worth);
          cy.log(worthValue);
          sum += worthValue;
        });
        cy.log("Total Non sales total is " + sum);
      });
  });

  it.only("calculate sale item price", () => {
    cy.visit("https://automationteststore.com/");
    cy.get(".thumbnail").find(".pricenew").invoke("text").as("saleItemPrice");
    cy.get("@saleItemPrice").then(($linkText) => {
      let itemPriceTotal = 0;
      const saleItemPrice = $linkText.split("$");
      cy.log(saleItemPrice);
      for (var i = 0; i < saleItemPrice.length; i++) {
        cy.log(saleItemPrice[i]);
        itemPriceTotal += Number(saleItemPrice[i]);    
      }

      cy.log("Total sales total is " + itemPriceTotal);
    });
  });
});
