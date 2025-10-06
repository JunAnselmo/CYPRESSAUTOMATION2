/// <reference types="Cypress" />

describe("Website Test Cases Website > OneTrust", () => {
    it("Verify that the user can tap on the Manage button", () => {

        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com/')   
        cy.wait(5000) 
        cy.url().should('include', 'bacardiapps')
     
        cy.get('#agegate').then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')

        cy.get('@iframe').find('#cookie-preferences').should('be.visible').click()
        cy.get('[role="alertdialog"]').should('be.visible')
    })

    it("Verify that the user can click on the More information", () => {

        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com/')   
        cy.wait(5000) 
        cy.url().should('include', 'bacardiapps')
     
        cy.get('#agegate').then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')

        cy.get('@iframe').find('#cookie-preferences').should('be.visible').click()
        cy.get('.privacy-notice-link').should('be.visible').invoke('removeAttr', 'target').click({force:true})
        cy.url().should('include', 'cookiepedia')
    })

    it("Verify that the user can click on allow all", () => {

        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com/')  
        cy.wait(5000) 
        cy.url().should('include', 'bacardiapps')
     
        cy.get('#agegate').then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')

        cy.get('@iframe').find('#cookie-preferences').should('be.visible').click()
        cy.get('#accept-recommended-btn-handler').should('be.visible').click()
        cy.get('@iframe').find('#cookie-preferences').click()

        cy.get('span.ot-switch-nob').should('not.be.disabled')


        cy.get('#accept-recommended-btn-handler').should('not.be.visible')
    })

    it("Verify that the user can access accordions", () => {

        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com/')   
        cy.wait(5000) 
        cy.url().should('include', 'bacardiapps')
     
        cy.get('#agegate').then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')

        cy.get('@iframe').find('#cookie-preferences').should('be.visible').click()
        cy.get('#ot-pc-content > .ot-sdk-row').should('be.visible')

        cy.get('.ot-acc-hdr').then(($ele) => {
           
                cy.wrap($ele).click({ multiple: true , force:true})
                cy.get('[ot-accordion="true"]').should('have.attr', 'ot-accordion', 'true')
                cy.log('Accordion Opened')
            
        })
    })

    it("Verify that the user can access Functional Cookies toggle", () => {

        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com/')  
        cy.wait(5000)  
        cy.url().should('include', 'bacardiapps')
     
        cy.get('#agegate').then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')

        cy.get('@iframe').find('#cookie-preferences').should('be.visible').click()
        cy.get('#ot-pc-content > .ot-sdk-row').should('be.visible')

        cy.get('#ot-pc-content > .ot-sdk-row').contains('Functional Cookies').then(() =>{

            cy.get('div[data-optanongroupid="C0003"] > .ot-acc-hdr > .ot-tgl > .ot-switch > .ot-switch-nob').click()


            cy.log('Enabled')
         })   
    })

    it("Verify that the user can access Performance Cookies toggle", () => {

        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com/')   
        cy.wait(5000) 
        cy.url().should('include', 'bacardiapps')
     
        cy.get('#agegate').then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')

        cy.get('@iframe').find('#cookie-preferences').should('be.visible').click()
        cy.get('#ot-pc-content > .ot-sdk-row').should('be.visible')

        cy.get('#ot-pc-content > .ot-sdk-row').contains('Performance Cookies').then(() =>{

            cy.get('div[data-optanongroupid="C0002"] > .ot-acc-hdr > .ot-tgl > .ot-switch > .ot-switch-nob').click()


            cy.log('Enabled')
         })   
    })

    it("Verify that the user custom and manage cookie is changing", () => {

        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com/') 
        cy.wait(5000)  
        cy.url().should('include', 'bacardiapps')
     
        cy.get('#agegate').then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')

        cy.get('@iframe').find('#cookie-manage').should('have.text', 'Manage Cookies')

        cy.get('@iframe').find('#cookie-preferences').should('be.visible').click()
        cy.get('.ot-pc-refuse-all-handler').should('be.visible').click()

        cy.get('@iframe').find('#cookie-manage').should('have.text', 'Custom Cookies')

    })

    it("Verify that the user can click on reject all", () => {

        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com/')  
        cy.wait(5000)  
        cy.url().should('include', 'bacardiapps')
     
        cy.get('#agegate').then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')

        cy.get('@iframe').find('#cookie-preferences').should('be.visible').click()
        cy.get('.ot-pc-refuse-all-handler').should('be.visible').click()
        cy.get('@iframe').find('#cookie-preferences').click()

        cy.get('span.ot-switch-nob').then(($ele) => {
                cy.wrap($ele).should('not.be.checked')
                cy.log('Disabled')
        })

        cy.get('#accept-recommended-btn-handler').should('not.be.visible')
    })
})