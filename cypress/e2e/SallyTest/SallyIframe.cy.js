// /<reference types="Cypress"/>

describe("iframe situation test", () => {
  it.only("handling modals and  iframe", () => {
    cy.visit("https://www.webdriveruniversity.com");
    cy.get("#iframe").invoke("removeAttr", "target").click({ force: true });

    cy.get("#frame").then(($iframe) => {
      const body = $iframe.contents().find("body");
      cy.wrap(body).as("mytestiframe");
      cy.get("@mytestiframe").find("#button-find-out-more").click();
      cy.get("@mytestiframe").find("#myModal").as("modal");
      cy.get("@modal").should(($text) => {
        const mytest = $text.text();
        expect(mytest).to.include(
          "Welcome to webdriveruniversity.com we sell a wide range of electrical goods such as laptops, game consoles, cameras..."
        );
      });
      cy.on("window:confirm", () => {
        return true;
      });
      cy.log("done iframe testing");
    });
  });
});
