/// <reference types="Cypress" />

describe("Verify variable, cypress commands, jquery commands", () => {
    it("Navigating to speecific product pages", () => {

        cy.visit("https://automationteststore.com/")

        //The following will fail
        // const makeupLink = cy.get("a[href*='product/category&path=']").contains("Makeup")
        // const skincareLink = cy.get("a[href*='product/category&path=']").contains("Skincare")

        // makeupLink.click()
        // skincareLink.click()


        //The following will pass
        // const makeupLink = cy.get("a[href*='product/category&path=']").contains("Makeup")
        // makeupLink.click()
        // // const skincareLink = cy.get("a[href*='product/category&path=']").contains("Skincare")
        // skincareLink.click()

        const makeupLink = cy.get("a[href*='product/category&path=']").contains("Makeup").click().then(function(clickMakeUp){
            cy.log("Clicked the" + clickMakeUp.text())
        })

        cy.get('h1 .maintext').then(($headerText) => {
            const headerText = $headerText.text()
            cy.log("Found header text: " + headerText)
            expect(headerText).is.eq('Makeup')
        })
        


        const skincareLink = cy.get("a[href*='product/category&path=']").contains("Skincare").click().then(function(clickSkinCare){
            cy.log("Clicked the" + clickSkinCare.text())
        })
    });


    it.only("Validate properties of the Contact Us Page", () => {

        cy.visit("https://automationteststore.com/index.php?rt=content/contact")


        //Uses cypress commands and chaining
        cy.contains('#ContactUsFrm', 'Contact Us Form').find('#field_11').should('contain', 'First name:')

        //JQuery Approach
        cy.contains('#ContactUsFrm', 'Contact Us Form').then(text => {
            const firstNameText = text.find('#field_11').text()
            expect(firstNameText).to.contain('First name:')

            //Embedded Commands (Closure)
            cy.get('#field_11').then(fnText =>{
                cy.log(fnText.text())
                cy.log(fnText)
            })
        })

        
    
    });
})