/// <reference types="Cypress" />

Cypress.on('uncaught:exception', (err, runnable) => {
    return false
})

describe("Assert if the expected result is met", () => {

    it("Confirm if the user can proceed to the normal flow - Enter valid credentials",  () => {

        cy.viewport(1920, 1080)
      
        cy.visit('https://cyclebar.xpodev.com/auth/login?location_id=cyclebar-demo-new-york', {
            auth: {
                username: 'admin',
                password: 'testify',
            },
        });

        cy.get('#form-input-email').should('be.visible').type('jun+543@foxholeqa.com')
        cy.get('#form-input-password').should('be.visible').type('123456')
        cy.get('.btn').click()
        cy.get('#form-input-email').should('not.have.class', 'is-invalid')
        cy.get('#form-input-password').should('not.have.class', 'is-invalid')
    })

    it("Confirm if the user will be prompted to enter credentials again. - Enter invalid credentials ",  () => {

        cy.viewport(1920, 1080)
      
        cy.visit('https://cyclebar.xpodev.com/auth/login?location_id=cyclebar-demo-new-yorks', {
            auth: {
                username: 'admin',
                password: 'testify',
            },
        });

        //Incorrect input
        cy.get('#form-input-email').should('be.visible').type('jun+543@foxholeqa')
        cy.get('#form-input-password').should('be.visible').type('123')
        cy.get('.btn').click()
        cy.get('#form-input-email').should('have.class', 'is-invalid')
        cy.get('#form-input-password').should('have.class', 'is-invalid')
        cy.get(':nth-child(3) > .invalid-feedback').should('have.text', 'Email Address must be a valid email')
        cy.get('.col-12 > .form-group > .invalid-feedback').should('have.text', 'Password must be at least 6 characters')

        //Refresh to remove input
        cy.reload()
        cy.wait(3000)

        //Empty input
        cy.get('.btn').click()
        cy.get('#form-input-email').should('have.class', 'is-invalid')
        cy.get('#form-input-password').should('have.class', 'is-invalid')
        cy.get(':nth-child(3) > .invalid-feedback').should('have.text', 'Email Address is a required field')
        cy.get('.col-12 > .form-group > .invalid-feedback').should('have.text', 'Password is a required field')
    })
})