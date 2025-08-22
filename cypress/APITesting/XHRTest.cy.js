///<reference types="cypress" />

describe("XHR Testing cases", () => {
  beforeEach(() => {
    cy.visit("https://example.cypress.io/commands/network-requests");
  });

  it("Get Request", () => {
    cy.intercept(
      {
        method: "GET",
        url: "**/comments/*",
      },
      {
        body: {
          postId: 1,
          id: 1,
          name: "sally test",
          email: "silly@gmail.com",
          body: "SKY IS BLUE",
        },
      }
    ).as("getComment");

    cy.get(".network-btn").click();

    cy.wait("@getComment").its("response.statusCode").should("eq", 200);
  });

  it("Get Request thru fake data", () => {
    cy.intercept(
      {
        method: "GET",
        url: "**/comments/*",
      },
      {
        fixture: "sallyfakedata2.json",
      }
    ).as("getComment");

    cy.get(".network-btn").click();

    cy.wait("@getComment").its("response.statusCode").should("eq", 200);
  });
  it("PUT Request", () => {
    let message = "sorry can not do anything about it";
    cy.intercept(
      {
        method: "PUT",
        url: "**/comments/*",
      },
      {
        statusCode: 404,
        body: { error: message },
        delay: 500,
      }
    ).as("putComment");

    cy.get(".network-put").click();
    cy.wait("@putComment");

    cy.get(".network-put-comment").should("contain", message);
  });

  it("PUT Request using mock data", () => {
    cy.intercept(
      {
        method: "PUT",
        url: "**/comments/*",
      },
      {
        statusCode: 404,
        fixture: "sallyfakedata.json",
        delay: 1000,
      }
    ).as("putComment");

    cy.get(".network-put").click();
    cy.wait("@putComment");

    cy.get(".network-put-comment").should(
      "contain",
      "sorry can not do anything about it !!"
    );
  });
});
