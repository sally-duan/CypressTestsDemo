// /<reference types="Cypress"/>

describe("mouse action test against webdriveruni", () => {
  it("scroll element into view", () => {
    cy.visit("https://www.webdriveruniversity.com/");
    cy.get("#actions")
      .scrollIntoView()
      .invoke("removeAttr", "target")
      .click({ force: true });
  });

  it("drag and drop", () => {
    cy.visit("https://www.webdriveruniversity.com/");
    cy.get("#actions")
      .scrollIntoView()
      .invoke("removeAttr", "target")
      .click({ force: true });

    cy.get("#draggable").trigger("mousedown", { which: 1 });

    cy.get("#droppable")
      .trigger("mousemove")
      .trigger("mouseup", { force: true });
  });

  it("double click", () => {
    cy.visit("https://www.webdriveruniversity.com/");
    cy.get("#actions")
      .scrollIntoView()
      .invoke("removeAttr", "target")
      .click({ force: true });

    cy.get("#double-click").dblclick();
  });

  it("click and hold", () => {
    cy.visit("https://www.webdriveruniversity.com/");
    cy.get("#actions")
      .scrollIntoView()
      .invoke("removeAttr", "target")
      .click({ force: true });

    cy.get("#click-box")
      .trigger("mousedown", { which: 1 })
      .then(($element) => {
        //expect($element).to.have.css("background-color", "rgb(0,255,0)"); //note: must be strict string comparsion, spacing matters
        expect($element).to.have.css("background-color", "rgb(0, 255, 0)");
      });
  });
});
