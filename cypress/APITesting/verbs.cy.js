///<reference types="cypress" />

describe("Use popular server site to do some action", () => {
  var result;
  it("validate the status code", () => {
    result = cy.request("https://jsonplaceholder.typicode.com/posts");
    result.its("status").should("equal", 200);
    cy.log("first api test done");
  });

  it("validate the get content", () => {
    result = cy
      .request({
        method: "GET",
        url: "https://jsonplaceholder.typicode.com/posts",
        headers: {
          accept: "application/json",
        },
      })
      .then((response) => {
        let body = JSON.parse(JSON.stringify(response.body));
        cy.log(body.length);
        cy.log(JSON.stringify(body[1]));
        expect(body[1]).has.property("userId");
        expect(body[1]).has.property("userId", 1);
        expect(body[1]).has.property("id");
        expect(body[1]).has.property("id", 2);
        expect(body[1]).has.property("title");
        expect(body[1]).has.property("body");

        body.forEach((element) => {
          expect(element).to.have.all.keys("userId", "id", "title", "body");
        });
      });
  });

  it("validate the post call", () => {
    let randomBody = Math.random().toString(36).substring(2);
    result = cy
      .request({
        method: "POST",
        url: "https://jsonplaceholder.typicode.com/posts",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: "sally post title",
          body: randomBody,
          userId: 1,
        }),
      })
      .then((response) => {
        let body = JSON.parse(JSON.stringify(response.body));
        cy.log(JSON.stringify(body));
        expect(body).has.property("id", 101);
        expect(body).has.property("userId", 1);
        expect(body).has.property("title", "sally post title");
        expect(body).has.property("body", randomBody);
      });
  });

  it("validate the status code", () => {
    result = cy.request("https://jsonplaceholder.typicode.com/posts");
    result.its("status").should("equal", 200);
    cy.log("first api test done");
  });
});
