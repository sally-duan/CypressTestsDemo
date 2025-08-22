///<reference types="cypress" />

describe("Sample API Test", () => {
  it("just log a value", () => {
    const myJson = { key: "sally" };
    cy.log("The key value is: " + myJson.key);
    expect(myJson.key).to.equal("sally");

    const values = [{"key1":"luke1"}, {"key2":"luke2"}, {"key3":"luke3"}, ];
    cy.log(values[0].key1,values[1].key2, values[2].key3 );
  });
});
