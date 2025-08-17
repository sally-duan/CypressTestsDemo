// /<reference types="Cypress"/>

describe("Test contact us page from automation test store", () => {
  it("should be able to submit", () => {
    cy.visit("https://automationteststore.com/index.php?rt=content/contact");
    cy.get("#ContactUsFrm_first_name").type("sally");
    cy.get("#ContactUsFrm_email").type("seattlesd@gmail.com");
    cy.get("#ContactUsFrm_email").should("have.attr", "name", "email");
    cy.get("#ContactUsFrm_enquiry").type("what is cooking");
    cy.contains('button[type="submit"]', "Submit").click();
    //below two ways are working for submit button
    // cy.get('.col-md-6 > .btn').click();
    //cy.get('button[type="submit"]').eq(0).click();

    cy.get(".mb40 > :nth-child(3)").should(
      "have.text",
      "Your enquiry has been successfully sent to the store owner!"
    );
  });
});

describe("Test Contact Us form via Automation Test Store with cross origin solution", () => {
  it.only("Should be able to submit a successful submission via contact us form", () => {
    cy.visit("https://www.automationteststore.com/");
    cy.get(".info_links_footer > :nth-child(5) > a")
      .click()
      .then(() => {
        cy.get("#ContactUsFrm_first_name").type("Joe");
        cy.get("#ContactUsFrm_email").type("joe_blogs@example.com");
        cy.get("#ContactUsFrm_enquiry").type(
          "Do you provide additional discount on bulk orders?"
        );
        cy.get(".col-md-6 > .btn").click();
      });
  });
});
