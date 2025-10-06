/// <reference types="Cypress" />

describe("Test Contact Us form via Automation Test Store", () => {
    it("Should be able to submit a successful submission via contact us form", () => {
        cy.visit('https://automationteststore.com/')
        //cy.get('a[href="https://automationteststore.com/index.php?rt=content/contact"]').click();
        //a[contains(@href, 'contact')]
        cy.xpath("//a[contains(@href, 'contact')]").click().then(function(linkText){
            cy.log("Clicked on link using text: " + linkText.text())
        })
        cy.xpath("//input[contains(@name, 'first')]").type("Junniekun")
        cy.xpath("//input[contains(@id, 'ContactUsFrm_email')]").type("Junniekun@example.com")
        cy.get("#ContactUsFrm_email").should('have.attr', 'name', 'email')
        cy.get('[id="ContactUsFrm_enquiry"]').type("Comment Test")
        cy.get('button[title="Submit"]').click()
        cy.get('.mb40 > :nth-child(3)').should('have.text', 'Your enquiry has been successfully sent to the store owner!')
        cy.log("Test has completed!")
    });
})