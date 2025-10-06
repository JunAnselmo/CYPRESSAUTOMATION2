/// <reference types="Cypress" />

describe("Website Test Cases Website > Courses", () => {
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
       

    it("Verify that the user can see the Navigation bar.", () => {

        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-main.aws-euw1-dev.bacardiapps.com/courses')   
        cy.url().should('include', 'courses')
     
        cy.get('#agegate').then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')
        cy.get('@iframe').find('#dateofbirth_yyyy').type('1997')
        cy.get('@iframe').find('#cookie-agree').click()

        cy.get('[style="display:flex;flex-direction:column"]').should('be.visible')
        cy.get('.header_link_active__FYXrO').should('be.visible') 

        cy.get('.header_link_active__FYXrO').click()
        cy.wait(20000)
        cy.url().should('include', 'bacardiapps')

        cy.get('.header_links_wrapper__7xzsK').contains('Courses').click()
        cy.wait(20000)
        cy.url().should('include', 'courses')

        cy.get('.header_links_wrapper__7xzsK').contains('Shows').click()
        cy.wait(30000)
        cy.url().should('include', 'shows')

        cy.get('.header_links_wrapper__7xzsK').contains('Articles').click()
        cy.wait(20000)
        cy.url().should('include', 'articles')
        
        cy.get('[href="/features"]').click()
        cy.wait(20000)
        cy.url().should('include', 'features')

        cy.get('[href="/our-story"]').click()
        cy.wait(20000)
        cy.url().should('include', 'our-story')
        
        cy.get('.header_link_button__7xnBc').invoke('removeAttr', 'target').click({force:true})
        
        cy.url().should('include', 'join')
        cy.go('back')
        

        cy.get('.header_logo__Jd5Gg > picture > img').click()
        cy.wait(20000)
        cy.url().should('include', 'bacardiapps')
    })

    it("Verify that the user can see the hero section.", () => {

        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-main.aws-euw1-dev.bacardiapps.com/courses')   
        cy.url().should('include', 'courses')
     
        cy.get('#agegate').then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')
        cy.get('@iframe').find('#dateofbirth_yyyy').type('1997')
        cy.get('@iframe').find('#cookie-agree').click()

        cy.get('.hero_title__qzoJr').should('have.text', 'Explore courses on cocktails, spirits and bartending skills') 
        cy.get('.hero_screen_shell__Asc5g').should('be.visible')
        cy.get('.cta-alt').should('have.text', 'Discover our courses')
        cy.get('.cta-alt').click()
    })

    it("Verify that the user can see the new background image of the hero.", () => {

        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-main.aws-euw1-dev.bacardiapps.com/courses')   
        cy.url().should('include', 'courses')
     
        cy.get('#agegate').then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')
        cy.get('@iframe').find('#dateofbirth_yyyy').type('1997')
        cy.get('@iframe').find('#cookie-agree').click()

        cy.get('[src="/img/hero/tag1@2x.png"]').should('be.visible') 
        cy.get('[src="/img/hero/tag2@2x.png"]').should('be.visible') 
        cy.get('[src="/img/hero/tag3@2x.png"]').should('be.visible') 
        cy.get('[src="/img/hero/splash2@2x.png"]').should('be.visible') 
        cy.get('[src="/img/hero/splash1@2x.png"]').should('be.visible') 
    })

    it("Verify that the user can see and access contents in the body of the page.", () => {

        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-main.aws-euw1-dev.bacardiapps.com/courses')   
        cy.url().should('include', 'courses')
     
        cy.get('#agegate').then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')
        cy.get('@iframe').find('#dateofbirth_yyyy').type('1997')
        cy.get('@iframe').find('#cookie-agree').click()

        cy.get('.container-big_inner').each(($el, index, $list) => {
            cy.log("Index:" + index + " :" + $el.text())

            cy.wrap($el).should('have.css', 'opacity', '1')
        })

        cy.get('.container-big_inner .card_picture___GSZn').each(($el, index, $list) => {
            cy.log("Index:" + index + " :")
            cy.get($el).should('have.css', 'opacity', '1')
        })

        cy.get('h2').each(($el, index, $list) => {
            cy.log("Index:" + index + " :" + $el.text())

            cy.get($el).should('have.css', 'opacity', '1').and('exist')
            expect($el).to.exist
        })

        cy.get('.container-big_inner .card_content__CmWLy span').each(($el) => {
            if($el.text().includes('See more')){

                cy.wrap($el).click({force:true})

                cy.log($el.text())  
                cy.log('clicked')
                cy.wait(500)
            }
        })

        cy.get('.container-big_inner .summary-cards_container__1vrxG .cta').each(($el) => {
            if($el.text().includes('Discover')){   

                cy.log($el.text())
                cy.wrap($el).then((link) => {
                    cy.request('HEAD', link.prop('href'))
                    .its('status')
                    .should('eq', 200);
                });

                // cy.wrap($el).click()
                // cy.get($el)
                // cy.log($el.text())  
                // cy.log('clicked')
                // cy.wait(1000)
                // cy.url().should('include', 'shows')
                // cy.go('back')
            }
        })
    })

    it("Verify that the user can see and access the footer", () => {

        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-main.aws-euw1-dev.bacardiapps.com/courses')   
        cy.url().should('include', 'courses')
     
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

        cy.get('.footer_cta__tWOzA').invoke('removeAttr', 'target').click({force:true})
        cy.url().should('include', 'feed')
        cy.wait(1000)

        cy.visit('https://digital-factory-freepour-frontend-main.aws-euw1-pre.bacardiapps.com/')   
        cy.url().should('include', 'bacardiapps')
        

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

        cy.visit('https://digital-factory-freepour-frontend-main.aws-euw1-pre.bacardiapps.com/')   

        cy.get('[href="mailto:hello@freepour.app"]').should('have.attr', 'href', 'mailto:hello@freepour.app')

        cy.get('.footer_links__khEvw > a:nth-of-type(2)').should('have.attr', 'href', "/files/T&C's_Freepour.pdf")

        cy.get('[href="/files/Privacy-Policy_Freepour.pdf"]').should('have.attr', 'href', "/files/Privacy-Policy_Freepour.pdf")

        cy.get('[href="https://www.bacardi.com/privacy-policy/"]').should('have.attr', 'href', "https://www.bacardi.com/privacy-policy/")
    })
})