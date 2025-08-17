describe("File upload test", () => {
  it("should be able to upload a file", () => {
    cy.visit("https://www.webdriveruniversity.com/");
    cy.get("#file-upload")
      .scrollIntoView()
      .invoke("removeAttr", "target")
      .click({ force: true });

     cy.get("input[name='filename']").selectFile("cypress/fixtures/testFile.txt");

    cy.get('#submit-button').click();
   
  });

    it("upload no file", () => {
    cy.visit("https://www.webdriveruniversity.com/");
    cy.get("#file-upload")
      .scrollIntoView()
      .invoke("removeAttr", "target")
      .click({ force: true });

  

    cy.get("#myFile").click();

    cy.get('#submit-button').click();
   
  });



});
