/// <reference types="Cypress" />

describe("Website Test Cases Website > Footer", () => {
    it("Verify that the user can pass through age gate", () => {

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
    })

    it("Verify that the elements in the footer section is rendered", () => {

        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-main.aws-euw1-pre.bacardiapps.com/')   
        cy.url().should('include', 'bacardiapps')
     
        cy.get('#agegate').then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')
        // cy.get('@iframe').find('#dateofbirth_dd').type('12')
        // cy.get('@iframe').find('#dateofbirth_mm').type('27')
        cy.get('@iframe').find('#dateofbirth_yyyy').type('1990')
        cy.get('@iframe').find('#cookie-agree').click()

        cy.get('#download').should('be.visible')

        cy.get('[src="/img/logo-footer@2x.png"').should('be.visible')

        cy.get('.footer_logo__7OZXS').contains('Skill up anywhere, anytime. Freepour is available on all devices.')

        cy.get('.footer_description__9nUUN').contains('Experience a faster, more reliable platform for professional bartender training. Learn cocktails, techniques, and spirits knowledge from global industry experts.')
      
        cy.get('.footer_cta__tWOzA').should('be.visible')
        cy.get('.footer_cta__tWOzA').invoke('removeAttr', 'target').click({force:true})
        cy.url().should('include', 'feed')
        cy.go('back')
        cy.visit('https://digital-factory-freepour-frontend-main.aws-euw1-pre.bacardiapps.com/')   
        cy.wait(3000)

        cy.get('.footer_socials__Gs4jg').should('be.visible')

        cy.get('.footer_responsible__Pnz7n').contains('Enjoy Responsibly.')
        cy.get('.footer_responsible__Pnz7n').contains('For information on Alcohol Responsibility visit')
        cy.get('.footer_responsible__Pnz7n').contains('www.responsibility.org')

        cy.get('.footer_copyright__fpSU1').contains('2025 FREEPOUR, BACARDI AND THE BAT LOGOS ARE TRADEMARKS.')

        cy.get('.footer_links__khEvw').contains('Contact us·Terms & Conditions·Privacy policy·Cookie policy')

        
    })

    it("Verify that the user can click on the social media links", () => {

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
     
        cy.get('[href="https://www.instagram.com/freepour_app/"]').invoke('removeAttr', 'target').click({force:true})
        cy.url().should('include', 'freepour_app')
        cy.go('back')
        cy.wait(3000)

        cy.get('[href="https://www.youtube.com/channel/UC6CWf0H7xLUXuHSq8-Gc0wQ"]').invoke('removeAttr', 'target').click({force:true})
        cy.url().should('include', 'UC6CWf0H7xLUXuHSq8-Gc0wQ')
        cy.go('back')
        cy.wait(3000)

        cy.get('[href="https://x.com/freepour_app"]').invoke('removeAttr', 'target').click({force:true})
        cy.url().should('include', 'freepour_app')
        cy.go('back')
        cy.wait(3000)

        cy.get('[href="https://www.facebook.com/freepourapp"]').invoke('removeAttr', 'target').click({force:true})
        cy.url().should('include', 'freepourapp')
        cy.go('back')
        cy.wait(3000)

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
    })

    it("Verify that the user can click on the Contact Us button", () => {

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
     
        cy.get('[href="mailto:hello@freepour.app"]').should('have.attr', 'href', 'mailto:hello@freepour.app')
    })
    
    it("Verify that the user can click on the Terms & Conditions", () => {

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
     
        cy.get('.footer_links__khEvw > a:nth-of-type(2)').should('have.attr', 'href', "/files/T&C's_Freepour.pdf")
    })

    it("Verify that the user can click on the Privacy Policy CTA", () => {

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
     
        cy.get('[href="/files/Privacy-Policy_Freepour.pdf"]').should('have.attr', 'href', "/files/Privacy-Policy_Freepour.pdf")
    })

    it("Verify that the user can click on the Privacy Policy CTA", () => {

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
     
        cy.get('[href="https://www.bacardi.com/privacy-policy/"]').should('have.attr', 'href', "https://www.bacardi.com/privacy-policy/")
    })
})