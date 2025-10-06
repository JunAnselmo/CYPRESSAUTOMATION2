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

    it("Verify that the user can click on the Login button", () => {
        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com/en/join')  
        cy.wait(5000) 
        cy.url().should('include', '/join')
     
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

    it("Verify that the user can enter a valid email address", () => {
        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com/en/login')  
        cy.wait(5000) 
        cy.url().should('include', '/login')
     
        cy.get('#agegate', { timeout: 10000 }).then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')
        cy.get('@iframe').find('#dateofbirth_yyyy').type('1997')
        cy.get('@iframe').find('#cookie-agree').click()
        cy.url().should('include', '/login')

        cy.get('#email').should('be.visible').type('jun+qa1@doublenines.co')
        cy.get('body').click(0,0);

        cy.get('#password').should('be.visible').type('P@ssw0rd')
        cy.get('body').click(0,0);

        cy.get('.sc-khLCKb > .sc-blHHSb').should('not.be.disabled')
    })

    it("Verify that the user can enter a invalid email address", () => {
        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com/en/login')  
        cy.wait(5000) 
        cy.url().should('include', '/login')
     
        cy.get('#agegate', { timeout: 10000 }).then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')
        cy.get('@iframe').find('#dateofbirth_yyyy').type('1997')
        cy.get('@iframe').find('#cookie-agree').click()
        cy.url().should('include', '/login')

        cy.get('#email').should('be.visible').type('jun+qa1@doublenines.co//')
        cy.get('body').click(0,0);
        cy.get('.sc-jwIPbr').should('be.visible').and('have.text', 'Please enter a valid email address.')
    })

    it("Verify that the user can enter a valid password", () => {
        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com/en/login')  
        cy.wait(5000) 
        cy.url().should('include', '/login')
     
        cy.get('#agegate', { timeout: 10000 }).then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')
        cy.get('@iframe').find('#dateofbirth_yyyy').type('1997')
        cy.get('@iframe').find('#cookie-agree').click()
        cy.url().should('include', '/login')

        cy.get('#email').should('be.visible').type('jun+qa1@doublenines.co')
        cy.get('body').click(0,0);

        cy.get('#password').should('be.visible').type('P@ssw0rd')
        cy.get('body').click(0,0);

        cy.get('.sc-khLCKb > .sc-blHHSb').should('not.be.disabled')
    })

    it("Verify that the user can enter an empty password", () => {
        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com/en/login')  
        cy.wait(5000) 
        cy.url().should('include', '/login')
     
        cy.get('#agegate', { timeout: 10000 }).then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')
        cy.get('@iframe').find('#dateofbirth_yyyy').type('1997')
        cy.get('@iframe').find('#cookie-agree').click()
        cy.url().should('include', '/login')

        cy.get('#password').should('be.visible').type('P@ssw0rd')
        cy.get('body').click(0,0);
        cy.get('#password').should('be.visible').clear()
        cy.get('.sc-gQaihK').should('be.visible').and('have.text', 'Password should not be empty.')
    })

    it("Verify that the user can see error message on incorrect email or password", () => {
        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com/en/login')  
        cy.wait(5000) 
        cy.url().should('include', '/login')
     
        cy.get('#agegate', { timeout: 10000 }).then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')
        cy.get('@iframe').find('#dateofbirth_yyyy').type('1997')
        cy.get('@iframe').find('#cookie-agree').click()
        cy.url().should('include', '/login')

       cy.get('#email').should('be.visible').type('jun+qa1@doublenines.com')
        cy.get('body').click(0,0);

        cy.get('#password').should('be.visible').type('P@ssw0rd1')
        cy.get('body').click(0,0);

        cy.get('.sc-khLCKb > .sc-blHHSb').should('not.be.disabled').click()
        cy.url().should('include', '/login')    
    })

    it("Verify that the user can visit forgot password", () => {
        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com/en/login')  
        cy.wait(5000) 
        cy.url().should('include', '/login')
     
        cy.get('#agegate', { timeout: 10000 }).then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')
        cy.get('@iframe').find('#dateofbirth_yyyy').type('1997')
        cy.get('@iframe').find('#cookie-agree').click()
        cy.url().should('include', '/login')

        cy.get('#email').should('be.visible').type('jun+qa1@doublenines.com')
        cy.get('body').click(0,0);

        cy.get('[title="Recover password"]').should('be.visible').click()
        cy.url().should('include', '/forgot-password')    
    })

    it("Verify that the user can click go back to sign up optionss", () => {
        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com/en/login')  
        cy.wait(5000) 
        cy.url().should('include', '/login')
     
        cy.get('#agegate', { timeout: 10000 }).then($iframe =>{
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')
        cy.get('@iframe').find('#dateofbirth_yyyy').type('1997')
        cy.get('@iframe').find('#cookie-agree').click()
        cy.url().should('include', '/login')

        cy.get('[class="sc-geXuza hqOPjE"]').should('be.visible').click({force: true})
        cy.url().should('include', '/join')    
    })
})