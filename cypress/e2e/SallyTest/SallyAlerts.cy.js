// /<reference types="Cypress"/>

describe("Alert cases", () => {
  it("Alert windows popup", () => {
    cy.visit("https://www.webdriveruniversity.com/");

    cy.get("#popup-alerts")
      .invoke("removeAttr", "target")
      .click({ force: true });

    cy.get("#button1").click();
    cy.on("window:alert", (word) => {
      expect(word).to.equal("I am an alert box!");
    });
  });

  it("Alert windows popup -ok", () => {
    cy.visit("https://www.webdriveruniversity.com/");

    cy.get("#popup-alerts")
      .invoke("removeAttr", "target")
      .click({ force: true });

    cy.get("#button4").click();
    cy.on("window:alert", (word) => {
      expect(word).to.equal("Press a button");
      return true;
    });
  });

  it("Alert windows popup -cancel", () => {
    cy.visit("https://www.webdriveruniversity.com/");

    cy.get("#popup-alerts")
      .invoke("removeAttr", "target")
      .click({ force: true });

    cy.get("#button4").click();
    cy.on("window:confirm", (word) => {
      return false;
    });

    cy.get("#confirm-alert-text").should("have.text", "You pressed Cancel!");
  });

  it("Alert windows popup function using a stub", () => {
    cy.visit("https://www.webdriveruniversity.com/");

    cy.get("#popup-alerts")
      .invoke("removeAttr", "target")
      .click({ force: true });

    const stub = cy.stub();
    cy.on("window:confirm", stub);

    cy.get("#button4")
      .click()
      .then(() => {
        expect(stub.getCall(0)).to.be.calledWith("Press a button!");
      })
      .then(() => {
        return true;
      })
      .then(() => {
        cy.get("#confirm-alert-text").should("have.text", "You pressed OK!");
      });
  });
});

/*
Event name	Triggered when…	Example usage
"window:alert"	Your app calls window.alert()	cy.on("window:alert", text => expect(text).to.eq("Done!")) =>it does not have ability to cancel, only ok
"window:confirm"	Your app calls window.confirm()	cy.on("window:confirm", () => false) → simulates clicking Cancel => the popup has ok and cancel two choices
"window:prompt"	Your app calls window.prompt()	cy.on("window:prompt", () => "My answer")
"uncaught:exception"	Your app throws an error Cypress didn’t catch	cy.on("uncaught:exception", () => false) → prevents test from failing
"fail"	A Cypress command or assertion fails	Cypress.on("fail", err => { throw err })
"log:added"	A new log entry is added to the Command Log	Cypress.on("log:added", log => console.log(log))
*/
