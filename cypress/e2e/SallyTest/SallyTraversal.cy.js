// /<reference types="Cypress"/>

describe("Traversing DOM elements in Cypress", () => {
  it("children() to get the children of DOM elements", () => {
    cy.visit("https://www.webdriveruniversity.com/");
    cy.get("#data-table")
      .scrollIntoView()
      .invoke("removeAttr", "target")
      .click({ force: true });

    cy.get(".traversal-breadcrumb")
      .children()
      .as("parent")
      .should("contain", "Home");
    cy.get("@parent").each(($child, index, list) => {
      cy.log(`Child ${index} : ${$child.text()}`);
    });
    cy.log("childrend test is done");
  });

  it("closest() to validate the closest ancestor DOM element", () => {
    cy.visit("https://www.webdriveruniversity.com/");
    cy.get("#data-table")
      .scrollIntoView()
      .invoke("removeAttr", "target")
      .click({ force: true });

    cy.get(".traversal-badge")
      .closest("ul")
      .should("contain.class", "list-group");
  });

  it("eq() to retrieve a specific element based on index", () => {
    cy.visit("https://www.webdriveruniversity.com/");
    cy.get("#data-table")
      .scrollIntoView()
      .invoke("removeAttr", "target")
      .click({ force: true });

    cy.get(".traversal-drinks-list")
      .children()
      .eq(0)
      .should("contain.id", "coffee");
  });

  it("filter() to retrieve DOM elements that match a specific selector", () => {
    cy.visit("https://www.webdriveruniversity.com/");
    cy.get("#data-table")
      .scrollIntoView()
      .invoke("removeAttr", "target")
      .click({ force: true });

    cy.get(".btn-group.btn-group-toggle")
      .children()
      .filter(".active")
      .should("contain", "Button-1");
  });

  it("find() to retrieve DOM elements of a given selector", () => {
    cy.visit("https://www.webdriveruniversity.com/");
    cy.get("#data-table")
      .scrollIntoView()
      .invoke("removeAttr", "target")
      .click({ force: true });

    cy.get(".pagination.traversal-pagination")
      .find("li")
      .should("have.length", 7);
  });

  it("first() to retrieve the first DOM element within elements ", () => {
    cy.visit("https://www.webdriveruniversity.com/");
    cy.get("#data-table")
      .scrollIntoView()
      .invoke("removeAttr", "target")
      .click({ force: true });
    cy.get(".btn-group.btn-group-toggle")
      .children()
      .first()
      .should("contain", "Button-1");
  });

  it("last() to retrieve the last DOM element within elements", () => {
    cy.visit("https://www.webdriveruniversity.com/");
    cy.get("#data-table")
      .scrollIntoView()
      .invoke("removeAttr", "target")
      .click({ force: true });

    cy.get(".btn-group.btn-group-toggle")
      .children()
      .last()
      .should("contain", "Button-4");
  });

  it("nextAll() to get all of the next sibling DOM elements within elements", () => {
    cy.visit("https://www.webdriveruniversity.com/");
    cy.get("#data-table")
      .scrollIntoView()
      .invoke("removeAttr", "target")
      .click({ force: true });

    cy.get(".btn-group.btn-group-toggle")
      .children()
      .first()
      .nextAll()
      .should("contain", "Button-2")
      .should("contain", "Button-3")
      .should("contain", "Button-4");
  });

  it("nextUntil() to get all of the next sibling DOM elements within elements until another element", () => {
    cy.visit("https://www.webdriveruniversity.com/");
    cy.get("#data-table")
      .scrollIntoView()
      .invoke("removeAttr", "target")
      .click({ force: true });

    cy.get(".btn-group.btn-group-toggle")
      .children()
      .first()
      .nextUntil("Button-4")
      .should("contain", "Button-2")
      .should("contain", "Button-3");
  });

  it("not() to remove DOM element(s) from the set of elements", () => {
    cy.visit("https://www.webdriveruniversity.com/");
    cy.get("#data-table")
      .scrollIntoView()
      .invoke("removeAttr", "target")
      .click({ force: true });

    cy.get(".btn-group.btn-group-toggle")
      .children()
      .not("active")
      .should("contain", "Button-2")
      .should("contain", "Button-3")
      .should("contain", "Button-4");
  });

  it("parent() To get parent DOM element of elements", () => {
    cy.visit("https://www.webdriveruniversity.com/");
    cy.get("#data-table")
      .scrollIntoView()
      .invoke("removeAttr", "target")
      .click({ force: true });

    cy.get(".traversal-mark").parent().should("contain", "Lorem ipsum");
  });

  it("parents() to get parents DOM element of elements", () => {
    cy.visit("https://www.webdriveruniversity.com/");
    cy.get("#data-table")
      .scrollIntoView()
      .invoke("removeAttr", "target")
      .click({ force: true });

    cy.get(".traversal-cite").parents().should("exist", "blockquote");
  });

  it("prev() to get the previous sibling DOM element within elements", () => {
    cy.visit("https://www.webdriveruniversity.com/");
    cy.get("#data-table")
      .scrollIntoView()
      .invoke("removeAttr", "target")
      .click({ force: true });

    cy.get("#sugar").prev().should("contain", "Espresso");
  });

  it("prevAll() to get all previous sibling DOM elements within elements", () => {
    cy.visit("https://www.webdriveruniversity.com/");
    cy.get("#data-table")
      .scrollIntoView()
      .invoke("removeAttr", "target")
      .click({ force: true });

    cy.get(".sales").prevAll().should("have.length", 2);
  });

  it("prevUntil() to get all previous sibling DOM elements within elements until other element", () => {
    cy.visit("https://www.webdriveruniversity.com/");
    cy.get("#data-table")
      .scrollIntoView()
      .invoke("removeAttr", "target")
      .click({ force: true });

    cy.get("#veggie").prevUntil("#fruits").should("have.length", 5);
  });

  it("siblings() To get all sibling DOM elements of elements", () => {
    cy.visit("https://www.webdriveruniversity.com/");
    cy.get("#data-table")
      .scrollIntoView()
      .invoke("removeAttr", "target")
      .click({ force: true });

    cy.get(".traversal-button-other-states .active")
      .siblings()
      .should("have.length", 3);
  });
});
