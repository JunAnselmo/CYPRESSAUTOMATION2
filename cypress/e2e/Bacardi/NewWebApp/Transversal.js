/// <reference types="Cypress" />

Cypress.on('uncaught:exception', (err, runnable) => {
    return false
})
describe("Website Test Cases Website > Login", () => {
    it("Verify that the user can click the X button", () => {

        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com/en/join')  
        cy.wait(5000)  
        cy.url().should('include', 'bacardiapps')
     
        cy.get('#agegate').then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')
        cy.get('@iframe').find('#dateofbirth_yyyy').type('1997')
        cy.get('@iframe').find('#cookie-agree').click()
        cy.url().should('include', '/join')

        cy.get('.sc-jwIPbr').should('be.visible').click()
        cy.url().should('include', '/feed')
    })

    it("Verify that the user can click on the facebook button", () => {
        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com/en/join')  
        cy.wait(5000) 
        cy.url().should('include', 'bacardiapps')
     
        cy.get('#agegate', { timeout: 10000 }).then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')
        cy.get('@iframe').find('#dateofbirth_yyyy').type('1997')
        cy.get('@iframe').find('#cookie-agree').click()
        cy.url().should('include', '/join')

        cy.get('.sc-ghWlax > :nth-child(1)').should('be.visible').and('have.text', 'Continue with Facebook').click({force:true})
    })

    it("Verify that the user can click on the Google button", () => {
        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com/en/join')  
        cy.wait(5000) 
        cy.url().should('include', 'bacardiapps')
     
        cy.get('#agegate', { timeout: 10000 }).then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')
        cy.get('@iframe').find('#dateofbirth_yyyy').type('1997')
        cy.get('@iframe').find('#cookie-agree').click()
        cy.url().should('include', '/join')

        cy.get('.sc-ghWlax > :nth-child(2)').should('be.visible').and('have.text', 'Continue with Google').click({force:true})
    })

    it("Verify that the user can click on the Apple button", () => {
        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com/en/join')  
        cy.wait(5000) 
        cy.url().should('include', 'bacardiapps')
     
        cy.get('#agegate', { timeout: 10000 }).then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')
        cy.get('@iframe').find('#dateofbirth_yyyy').type('1997')
        cy.get('@iframe').find('#cookie-agree').click()
        cy.url().should('include', '/join')

        cy.get('.sc-ghWlax > :nth-child(3)').should('be.visible').and('have.text', 'Continue with Apple').click({force:true})
    })

    it("Verify that the user can click on the Email button", () => {
        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com/en/join')  
        cy.wait(5000) 
        cy.url().should('include', 'bacardiapps')
     
        cy.get('#agegate', { timeout: 10000 }).then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')
        cy.get('@iframe').find('#dateofbirth_yyyy').type('1997')
        cy.get('@iframe').find('#cookie-agree').click()
        cy.url().should('include', '/join')

        cy.get('.sc-ghWlax > :nth-child(4)').should('be.visible').and('have.text', 'Sign in with Email').click({force:true})
    })

    it("Verify that the user can click on the Login button", () => {
        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com/en/join')  
        cy.wait(5000) 
        cy.url().should('include', 'bacardiapps')
     
        cy.get('#agegate', { timeout: 10000 }).then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')
        cy.get('@iframe').find('#dateofbirth_yyyy').type('1997')
        cy.get('@iframe').find('#cookie-agree').click()
        cy.url().should('include', '/join')

        cy.get('.sc-dntaoT > a').should('be.visible').and('have.text', 'Login.').click({force:true})
        cy.url().should('include', '/login')
    })
})