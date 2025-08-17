describe("Datepicker test", () => {
  it("should have today as shown", () => {
    cy.visit("https://www.webdriveruniversity.com/");
    cy.get("#datepicker")
      .scrollIntoView()
      .invoke("removeAttr", "target")
      .click({ force: true });
    const today = new Date();
    const dd = String(today.getDate());

    cy.get("#datepicker").click();
    cy.get("td.today.day", { timeout: 5000 }).should("contain.text", dd);
  });



});
