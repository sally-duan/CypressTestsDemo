// /<reference types="Cypress"/>

describe("Test contact us page from webdriveruni", () => {
  it("should be able to submit", () => {
    cy.visit("https://www.webdriveruniversity.com/");
    // cy.url().then((url) => console.log("Current URL is:", url));
    // cy.url().then((url) => console.log(window.location.href));
    cy.url().then((url) => {
      Cypress.log({
        name: "URL test logging",
        message: url,
        consoleProps: () => {
          return { "test's current url": url };
        }, //this line is only info on the console
      });
    });

    // cy.get('h1').filter ((index, element)=>{
    //   return element.innerHTML.toLowerCase().includes('contact us')
    // }).click();
    // cy.get('#contact-us').click({force:true});

    cy.get("meta[charset]")
      .invoke("attr", "charset")
      .should("match", /^utf-8$/i);
    cy.document().should("have.property", "charset").and("eq", "UTF-8");
    cy.document().its("charset").invoke("toLowerCase").should("eq", "utf-8");

    cy.visit("https://www.webdriveruniversity.com/Contact-Us/contactus.html");
    cy.url().should("includes", "contactus");

    cy.get('[name="first_name"]').type("sally");
    cy.get('[name="last_name"]').type("duan");
    cy.get('[name="email"]').type("seattlesd@gmail.com");
    cy.get('[name="message"]').type("nice try");
    cy.get('[value ="SUBMIT"]').click();
    cy.get("h1").should("have.text", "Thank You for your Message!");
  });

  it("should not be able to submit when missing required field", () => {
    cy.visit("https://www.webdriveruniversity.com/Contact-Us/contactus.html");

    cy.get('[name="first_name"]').type("sally");
    cy.get('[name="last_name"]').type("duan");
    cy.get('[name="message"]').type("nice try");
    cy.get('[value ="SUBMIT"]').click();
    cy.get("body").contains("Error: all fields are required");
  });



    it("fool the browser to let it think same origin by removing target _blank attribute", () => {
        //cy.visit("http://www.webdriveruniversity.com/Contact-Us/contactus.html");
        cy.visit("http://www.webdriveruniversity.com")
        cy.get('#contact-us').invoke('removeAttr', 'target').click({force:true})
        cy.get('[name="first_name"]').type("Tom");
        cy.get('[name="last_name"]').type("blogs");
        cy.get('textarea.feedback-input').type("How can I learn Cypress?")
        cy.get('[type="submit"]').click();
        cy.get('body').contains('Error: all fields are required');
    });

});

describe("Handling Multiple Websites in Cypress", () => {
  it("Navigates from WebDriver University to Automation Test Store", () => {
    cy.visit("https://www.webdriveruniversity.com"); // Start on WebDriver University
 
    cy.get('#automation-test-store').invoke('removeAttr', 'target').click(); // Click link to new website
 
    cy.origin('https://automationteststore.com', () => {
      cy.get('.info_links_footer > :nth-child(5) > a', { timeout: 10000 }).should('be.visible').click(); // Click something on the new website
    });
  });
});