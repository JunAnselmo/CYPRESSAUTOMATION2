/// <reference types="Cypress" />

describe("Website Test Cases Website > Favicon", () => {
    it("Verify that the user can see the correct Favicon", () => {

        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-main.aws-euw1-pre.bacardiapps.com/')   
        cy.url().should('include', 'bacardiapps')
     
        cy.get('#agegate').then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')
        cy.get('@iframe').find('#dateofbirth_yyyy').type('1997')
        cy.get('@iframe').find('#cookie-agree').click()

        cy.get('head link[rel="apple-touch-icon"], head link[rel="apple-touch-icon"]').should('have.attr', 'href', '/favicon.ico')
    })

})