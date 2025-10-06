/// <reference types="Cypress" />

Cypress.on('uncaught:exception', (err, runnable) => {
    return false
})
describe("Website Test Cases Website > Create Profile", () => {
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

    it("Verify that there is no error message using correct email", () => {
        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com/en/join')
        cy.wait(5000)
        cy.url().should('include', 'bacardiapps')

        cy.get('#agegate', { timeout: 10000 }).then($iframe => {
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')
        cy.get('@iframe').find('#dateofbirth_yyyy').type('1997')
        cy.get('@iframe').find('#cookie-agree').click()
        cy.url().should('include', '/join')

        cy.get('.sc-ghWlax > .sc-khLCKb').eq(3).should('contain', 'Sign').click({ force: true })
        cy.wait(5000)
        cy.url().should('include', '/signup')

        cy.get('#email').should('be.visible').type('jun@doublenines.co')
        cy.get('body').click(0,0)

        cy.get('.sc-fqujGp').should('not.have.text', 'Please enter a valid email address.')
    })

    it("Verify that there is an error message using incorrect email", () => {
        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com/en/join')
        cy.wait(5000)
        cy.url().should('include', 'bacardiapps')

        cy.get('#agegate', { timeout: 10000 }).then($iframe => {
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')
        cy.get('@iframe').find('#dateofbirth_yyyy').type('1997')
        cy.get('@iframe').find('#cookie-agree').click()
        cy.url().should('include', '/join')

        cy.get('.sc-ghWlax > .sc-khLCKb').eq(3).should('contain', 'Sign').click({ force: true })
        cy.wait(5000)
        cy.url().should('include', '/signup')

        cy.get('#email').should('be.visible').type('jun@doublenines')
        cy.get('body').click(0,0);
        cy.get('.sc-hRgSog').should('have.text', 'Please enter a valid email address.')
    })

    it("Verify that there is no error message using correct password", () => {
        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com/en/join')
        cy.wait(5000)
        cy.url().should('include', 'bacardiapps')

        cy.get('#agegate', { timeout: 10000 }).then($iframe => {
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')
        cy.get('@iframe').find('#dateofbirth_yyyy').type('1997')
        cy.get('@iframe').find('#cookie-agree').click()
        cy.url().should('include', '/join')

        cy.get('.sc-ghWlax > .sc-khLCKb').eq(3).should('contain', 'Sign').click({ force: true })
        cy.wait(5000)
        cy.url().should('include', '/signup')
        
        cy.get('#password').clear()
        cy.get('#password').should('be.visible').type('P@ssw0rd')
        cy.get('#password').should('have.css','border-bottom','1.25px solid rgb(255, 255, 255)')
    })

    it("Verify that there is no error message using correct password", () => {
        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com/en/join')
        cy.wait(5000)
        cy.url().should('include', 'bacardiapps')

        cy.get('#agegate', { timeout: 10000 }).then($iframe => {
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')
        cy.get('@iframe').find('#dateofbirth_yyyy').type('1997')
        cy.get('@iframe').find('#cookie-agree').click()
        cy.url().should('include', '/join')

        cy.get('.sc-ghWlax > .sc-khLCKb').eq(3).should('contain', 'Sign').click({ force: true })
        cy.wait(5000)
        cy.url().should('include', '/signup')

        cy.get('#password').should('be.visible').type('asasasas')
        cy.get('body').click(0,0);
        cy.get('#password').should('have.css','border-bottom', '1.25px solid rgb(237, 73, 45)')
    })

    it("Verify that the user can show and hide password", () => {
        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com/en/join')
        cy.wait(5000)
        cy.url().should('include', 'bacardiapps')

        cy.get('#agegate', { timeout: 10000 }).then($iframe => {
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')
        cy.get('@iframe').find('#dateofbirth_yyyy').type('1997')
        cy.get('@iframe').find('#cookie-agree').click()
        cy.url().should('include', '/join')

        cy.get('.sc-ghWlax > .sc-khLCKb').eq(3).should('contain', 'Sign').click({ force: true })
        cy.wait(5000)
        cy.url().should('include', '/signup')

        cy.get('#password').should('be.visible').type('P@ssw0rd')
        cy.get('body').click(0,0);
        cy.get('.sc-kEsJEW > img').should('have.attr','alt', 'Eye').and('be.visible').then(()=>{
            cy.get('#password').should('have.attr','type', 'password').and('be.visible')
            cy.log('Passw0rd is Hidden')
        })

        cy.get('.sc-kEsJEW > img').click()
        cy.get('body').click(0,0)
        cy.get('.sc-kEsJEW > img').should('have.attr','alt', 'Eye Hidden').and('be.visible').then(()=>{
            cy.get('#password').should('have.attr','type', 'text').and('be.visible')
            cy.log('Passw0rd is Shown')
        })
    })

    it("Verify that the user can enter and validate correct first name", () => {
        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com/en/join')
        cy.wait(5000)
        cy.url().should('include', 'bacardiapps')

        cy.get('#agegate', { timeout: 10000 }).then($iframe => {
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')
        cy.get('@iframe').find('#dateofbirth_yyyy').type('1997')
        cy.get('@iframe').find('#cookie-agree').click()
        cy.url().should('include', '/join')

        cy.get('.sc-ghWlax > .sc-khLCKb').eq(3).should('contain', 'Sign').click({ force: true })
        cy.wait(5000)
        cy.url().should('include', '/signup')

        cy.get('#firstName').should('be.visible').type('Jun').then(($element) =>{
            expect($element).to.have.css('caret-color','rgb(247, 220, 55)')
             cy.log('First Name is Accepted')
             cy.get('#firstName').clear()
        })

        cy.get('body').click(0,0);
        cy.wait(5000)
        cy.get('.sc-hRgSog').should('have.text', 'First name should not be empty.')
        cy.get('#firstName').should('have.css','border-bottom', '1.25px solid rgb(237, 73, 45)')
        cy.log('First Name is not Accepted')
    })

    it("Verify that the user can enter and validate correct last name", () => {
        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com/en/join')
        cy.wait(5000)
        cy.url().should('include', 'bacardiapps')

        cy.get('#agegate', { timeout: 10000 }).then($iframe => {
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')
        cy.get('@iframe').find('#dateofbirth_yyyy').type('1997')
        cy.get('@iframe').find('#cookie-agree').click()
        cy.url().should('include', '/join')

        cy.get('.sc-ghWlax > .sc-khLCKb').eq(3).should('contain', 'Sign').click({ force: true })
        cy.wait(5000)
        cy.url().should('include', '/signup')

        cy.get('#lastName').should('be.visible').type('Jun').then(($element) =>{
            expect($element).to.have.css('caret-color','rgb(247, 220, 55)')
             cy.log('First Name is Accepted')
             cy.get('#lastName').clear()
        })

        cy.get('body').click(0,0);
        cy.wait(5000)
        cy.get('.sc-jlHfjz').should('have.text', 'Last name should not be empty.')
        cy.get('#lastName').should('have.css','border-bottom', '1.25px solid rgb(237, 73, 45)')
        cy.log('First Name is not Accepted')
    })

    it("Verify that the next button is being enabled and disabled", () => {
        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com/en/join')
        cy.wait(5000)
        cy.url().should('include', 'bacardiapps')

        cy.get('#agegate', { timeout: 10000 }).then($iframe => {
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')
        cy.get('@iframe').find('#dateofbirth_yyyy').type('1997')
        cy.get('@iframe').find('#cookie-agree').click()
        cy.url().should('include', '/join')

        cy.get('.sc-ghWlax > .sc-khLCKb').eq(3).should('contain', 'Sign').click({ force: true })
        cy.wait(5000)
        cy.url().should('include', '/signup')



        cy.get('.sc-cHqXqK > .sc-khLCKb').should('be.visible').and('be.disabled')

        cy.get('#email').should('be.visible').type('jun+aut1@doublenines.co')
        cy.get('#password').should('be.visible').type('P@ssw0rd')
        cy.get('#firstName').should('be.visible').type('Jun')
        cy.get('#lastName').should('be.visible').type('Anselmo')

        cy.get('.sc-cHqXqK > .sc-khLCKb').should('be.visible').and('not.be.disabled')
    })

    it("Verify that the user can click on the Login button", () => {
        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com/en/join')
        cy.wait(5000)
        cy.url().should('include', 'bacardiapps')

        cy.get('#agegate', { timeout: 10000 }).then($iframe => {
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')
        cy.get('@iframe').find('#dateofbirth_yyyy').type('1997')
        cy.get('@iframe').find('#cookie-agree').click()
        cy.url().should('include', '/join')

        cy.get('.sc-ghWlax > .sc-khLCKb').eq(3).should('contain', 'Sign').click({ force: true })
        cy.wait(5000)
        cy.url().should('include', '/signup')

        cy.get('[title="Log into an existing account"]').click({force:true})
        cy.url().should('include', '/login')
    })

    it.only("Verify that the user can create account and pass through", () => {
        cy.viewport(1920, 1080)
        cy.visit('https://digital-factory-freepour-frontend-webapp.aws-euw1-dev.bacardiapps.com/en/join')
        cy.wait(5000)
        cy.url().should('include', 'bacardiapps')

        cy.get('#agegate', { timeout: 10000 }).then($iframe => {
            const body = $iframe.contents().find('body')
            cy.wrap(body).as('iframe')
        })

        cy.get('@iframe').find('#age-gate').as('modal')
        cy.get('@iframe').find('#dateofbirth_yyyy').type('1997')
        cy.get('@iframe').find('#cookie-agree').click()
        cy.url().should('include', '/join')

        cy.get('.sc-ghWlax > .sc-khLCKb').eq(3).should('contain', 'Sign').click({ force: true })
        cy.wait(5000)
        cy.url().should('include', '/signup')

        //sign up
        cy.get('.sc-cHqXqK > .sc-khLCKb').should('be.visible').and('be.disabled')


        cy.get('#email').should('be.visible').type('jun+aut5@doublenines.co')
        cy.get('#password').should('be.visible').type('P@ssw0rd')
        cy.get('#firstName').should('be.visible').type('Jun')
        cy.get('#lastName').should('be.visible').type('Anselmo')


        //workplace
        cy.get('.sc-cHqXqK > .sc-khLCKb').should('be.visible').and('not.be.disabled').click()
        cy.wait(5000)
        cy.url().should('include', '/workplace')   

        cy.get('#workplace').should('be.visible').click()
        cy.get('body').click(0,0);
        cy.wait(5000)
        cy.get('.sc-dqCRwF').should('contain', 'Please type in to select a workplace from the options.')
        cy.get('.sc-cHqXqK > .sc-khLCKb').should('be.visible').and('be.disabled')

        
        cy.get('#workplace').should('be.visible').type('usa  ')
        cy.get('.sc-enMaOJ > img').click()
        cy.get('.sc-fUEImY > :nth-child(1)').click()
        cy.get('.sc-eXvyUU').should('be.visible')
        cy.get('.sc-cHqXqK > .sc-khLCKb').should('be.visible').and('not.be.disabled').click()
        cy.wait(5000)

        //legal
        cy.url().should('include', '/legal')   

        cy.get('.sc-cHqXqK > .sc-khLCKb').should('be.disabled')
        cy.get('.sc-dwGkES > :nth-child(1) > a').invoke('removeAttr', 'target').click({force:true})
        cy.wait(5000)
        cy.url().should('include', '/Freepour_TC_EN.pdf')  
        cy.go('back')
        cy.wait(5000)

        cy.get('.sc-dwGkES > :nth-child(2) > a').invoke('removeAttr', 'target').click({force:true})
        cy.wait(5000)
        cy.url().should('include', '/Privacy_Policy_Freepour_EN.pdf')  
        cy.go('back')
        cy.wait(5000)

        cy.get('.sc-dwGkES > :nth-child(3) > a').invoke('removeAttr', 'target').click({force:true})
        cy.wait(5000)
        cy.url().should('include', 'Freepour_Content_Guidelines_EN.pdf')  
        cy.go('back')
        cy.wait(5000)

        cy.get('[class="sc-jTpVWm eURQSW"').should('be.visible').click()
        cy.get('.sc-cHqXqK > .sc-khLCKb').should('not.be.disabled').click()
        cy.url().should('include', '/legal')   

    })
})