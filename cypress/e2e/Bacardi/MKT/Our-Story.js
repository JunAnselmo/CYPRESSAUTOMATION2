/// <reference types="Cypress" />

describe("Website Test Cases Website > Our Story", () => {
    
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
       

    it("Verify that the user can see and access the navigation bar", () => {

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

        cy.get('.header_logo__Jd5Gg').should('be.visible')
        cy.get('.header_links__F8yRq').should('be.visible')

        cy.get('.header_link_active__FYXrO').click()
        cy.wait(20000)
        cy.url().should('include', 'bacardiapps')

        cy.get('.header_links_wrapper__7xzsK').contains('Courses').click()
        cy.wait(20000)
        cy.url().should('include', 'courses')

        cy.get('.header_links_wrapper__7xzsK').contains('Shows').click()
        cy.wait(20000)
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
        cy.visit('https://digital-factory-freepour-frontend-main.aws-euw1-dev.bacardiapps.com/our-story')   
        cy.url().should('include', '/our-story')
     
        cy.get('#agegate').then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')
        cy.get('@iframe').find('#dateofbirth_yyyy').type('1997')
        cy.get('@iframe').find('#cookie-agree').click()

        cy.get('.fade-bottom-long-in').contains('We launched Freepour in February 2021 and we are now available in 10 countries') 
        cy.get('h1 > strong').should('be.visible')
    })

    it("Verify that the user can see the new background image of the hero.", () => {

        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-main.aws-euw1-dev.bacardiapps.com/our-story')   
        cy.url().should('include', 'our-story')
     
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

    it("Verify that the user can click on 10 countries CTA", () => {

        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-main.aws-euw1-dev.bacardiapps.com/our-story')   
        cy.url().should('include', '/our-story')
     
        cy.get('#agegate').then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')
        cy.get('@iframe').find('#dateofbirth_yyyy').type('1997')
        cy.get('@iframe').find('#cookie-agree').click()

        cy.get('h1 > strong').click()

        cy.get('.hero-alt_tooltip__Q5zEQ > li').should(($lis) => {
            expect($lis).to.have.length(10)
            expect($lis.eq(0)).to.contain('Australia')
            expect($lis.eq(1)).to.contain('Colombia')
            expect($lis.eq(2)).to.contain('Czech Republic')
            expect($lis.eq(3)).to.contain('Ireland')
            expect($lis.eq(4)).to.contain('Peru')
            expect($lis.eq(5)).to.contain('Poland')
            expect($lis.eq(6)).to.contain('Spain')
            expect($lis.eq(7)).to.contain('Switzerland')
            expect($lis.eq(8)).to.contain('United Kingdom')
            expect($lis.eq(9)).to.contain('United States')
        })
    })

    it("Verify that the user can see the contents of the body", () => {

        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-main.aws-euw1-dev.bacardiapps.com/our-story')   
        cy.url().should('include', '/our-story')
     
        cy.get('#agegate').then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        
        // cy.get('@iframe').find('#dateofbirth_dd').type('12')
        // cy.get('@iframe').find('#dateofbirth_mm').type('27')
        cy.get('@iframe').find('#dateofbirth_yyyy').type('1990')
        cy.get('@iframe').find('#cookie-agree').click()
        cy.wait(3000)
        cy.get('h1 > strong').click()
        
        cy.get('.fade-bottom-in').should('be.visible') 
        cy.get('div.fade-bottom-in > h2').should('be.visible').and('have.text', 'We’re a global app developed by a small team of former bartenders, spirits experts, and technology professionals with over 250 years of combined experience between all our contributors.')
        cy.get('div.fade-bottom-in > p').should('be.visible').and('have.text', 'Our goal is to provide a fresh new platform for the bartending industry to grow and evolve that celebrates the spirit of bartending. We work with experts to offer endless opportunities for you to get inspired, learn new tips, improve your skills and industry knowledge, and connect with the international bartending community whenever, wherever.')
    
        cy.get('.container-big_inner').each(($el, index, $list) => {
            cy.log("Index:" + index + " :" + $el.text())

            cy.wrap($el).should('have.css', 'opacity', '1').and('be.visible')
        })

        cy.get('[src="/img/story/block-1.png"').should('have.css', 'opacity', '1')
        cy.get('[src="/img/story/block-2.png"').should('have.css', 'opacity', '1')
        cy.get('[src="/img/story/block-3.png"').should('have.css', 'opacity', '1')
        cy.get('[src="/img/story/block-4.png"').should('have.css', 'opacity', '1')
    
    })

    it("Verify that the user can see and access the footer", () => {

        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-main.aws-euw1-dev.bacardiapps.com/our-story')   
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