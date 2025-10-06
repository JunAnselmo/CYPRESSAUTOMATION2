/// <reference types="Cypress" />

describe("Website Test Cases Website > AgeGate", () => {
    it("Verify that the user can see the new brand logo", () => {

        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com')  
        cy.wait(5000)  
        cy.url().should('include', 'bacardiapps')
     
        cy.get('#agegate').then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })
        cy.get('@iframe').find('.age-gate__logo').should('be.visible')
    })

    it("Verify that the user sees a Please enter your year of birth", () => {
        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com')  
        cy.wait(5000) 
        cy.url().should('include', 'bacardiapps')
     
        cy.get('#agegate', { timeout: 10000 }).then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe', { timeout: 10000 }).find('.form__title').as('title')
        cy.get('@title').should('have.text', ' PLEASE ENTER YOUR YEAR OF BIRTH ')
    })

    it("Verify that the user sees the year text field.", () => {

        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com') 
        cy.wait(5000)  
        cy.url().should('include', 'bacardiapps')
     
        cy.get('#agegate').then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#dateofbirth_yyyy').should('be.visible')
    })

    it("Verify that the user can enter and validate year of birth", () => {

        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com')
        cy.wait(5000)     
        cy.url().should('include', 'bacardiapps')
     
        cy.get('#agegate').then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        //0 or empty date
        cy.get('@iframe').find('#dateofbirth_yyyy').should('be.visible').type('0000')
        cy.get('@iframe').find('#cookie-agree').click()
        cy.get('@iframe').find('.form__input-validation').contains('Please enter a year between 1875 and 2007.').should('be.visible')

        //2024 or 1 year old
        cy.get('@iframe').find('#dateofbirth_yyyy').should('be.visible').type('2024')
        cy.get('@iframe').find('#cookie-agree').click({force:true})
        cy.get('@iframe').find('#ldaFailedError').contains('Unfortunately you are not old enough yet').should('be.visible')
        cy.url().should('include', '')
    })

    it("Verify that the user can enter using valid date", () => {

        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com')  
        cy.wait(5000)      
        cy.url().should('include', 'bacardiapps')
     
        cy.get('#agegate').then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#dateofbirth_yyyy').type('1997')
        cy.get('@iframe').find('#cookie-agree').click()
        cy.url().should('include', 'bacardiapps')
    })

    it("Verify that the user can click on Cookie Policy", () => {

        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com')   
        cy.wait(5000)      
        cy.url().should('include', 'bacardiapps')
     
        cy.get('#agegate').then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('.age-gate__policies').contains('Cookie Policy').invoke('removeAttr', 'target').click({force:true})
        cy.url().should('include', 'bacardi')
    })

    it("Verify that the user can click on Privacy Policy", () => {

        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com')  
        cy.wait(5000)       
        cy.url().should('include', 'bacardiapps')
     
        cy.get('#agegate').then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('.age-gate__policies').contains('Privacy Policy').invoke('removeAttr', 'target').click({force:true})
        cy.url().should('include', 'freepour')
    })

    it("Verify that the user can tap on the Manage button", () => {

        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com')  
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

    it("Verify that the user can tap on the Terms and Conditions", () => {

        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com')  
        cy.wait(5000)        
        cy.url().should('include', 'bacardiapps')
     
        cy.get('#agegate').then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')

        cy.get('@iframe').find('.age-gate__terms-conditions').should('be.visible').invoke('removeAttr', 'target').click({force:true})
        cy.url().should('include', 'bacardi')
    })

    it("Verify that the user can tap on the Terms and Conditions", () => {

        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com')  
        cy.wait(5000)        
        cy.url().should('include', 'bacardiapps')
     
        cy.get('#agegate').then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')

        cy.get('@iframe').find('.age-gate__terms-conditions').should('be.visible')
        cy.get('@iframe').find('.age-gate__responsibility').should('be.visible')

        cy.origin('https://www.responsibility.org', () => {
            cy.on('uncaught:exception', (e) => {
                if (e.message.includes('Things went bad')) {
                    // we expected this error, so let's ignore it
                    // and let the test continue
                    return false
                }
            })
        })
        cy.url().should('include', '')
        cy.go('back')
        cy.wait(3000)

        cy.get('@iframe').find('.age-gate__trademark').should('be.visible')
    })
})