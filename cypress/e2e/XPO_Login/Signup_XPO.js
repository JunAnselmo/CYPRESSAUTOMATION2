/// <reference types="Cypress" />

Cypress.on('uncaught:exception', (err, runnable) => {
    return false
})

describe("Assert if the expected result is met", () => {

    it("Confirm if the user can proceed to the normal flow - Enter valid credentials",  () => {

        cy.viewport(1920, 1080)
      
        cy.visit('https://cyclebar.xpodev.com/auth/register?location_id=cyclebar-demo-new-york', {
            auth: {
                username: 'admin',
                password: 'testify',
            },
        });

        //First Name
        cy.get('#form-input-firstName').should('be.visible').type('Jun')
        cy.get('#form-input-firstName').should('not.have.class', 'is-invalid')

        //Last Name
        cy.get('#form-input-lastName').should('be.visible').type('Anselmo')
        cy.get('#form-input-lastName').should('not.have.class', 'is-invalid')

        //Email
        cy.get('#form-input-email').should('be.visible').type('jun+QA2@foxholeqa.com')
        cy.get('#form-input-email').should('not.have.class', 'is-invalid')

        //Phone Number
        cy.get('#form-input-phoneMain').should('be.visible').type('1234567890')
        cy.get('#form-input-phoneMain').should('not.have.class', 'is-invalid')

        //Password
        cy.get('#form-input-password').should('be.visible').type('123456')
        cy.get('#form-input-password').should('not.have.class', 'is-invalid')

        //Repeat Password
        cy.get('#form-input-passwordConfirmation').should('be.visible').type('123456')
        cy.get('#form-input-passwordConfirmation').should('not.have.class', 'is-invalid')

        //Date of Birth
        cy.get('.col-sm-6 > .form-control').select('12').should('have.value', '12')
        cy.get('#form-input-birthDate > :nth-child(2) > .form-control').select('27').should('have.value', '27')
        cy.get(':nth-child(3) > .form-control').select('1997').should('have.value', '1997')
        
        cy.get('.col > label').should('not.have.class', 'is-invalid')   
        
        cy.get(':nth-child(2) > span > input').click()
        //cy.get('.btn').click()
    })

    it("Confirm if the user will be prompted to enter credentials again. - Enter invalid credentials ",  () => {

        cy.viewport(1920, 1080)
      
        cy.visit('https://cyclebar.xpodev.com/auth/register?location_id=cyclebar-demo-new-york', {
            auth: {
                username: 'admin',
                password: 'testify',
            },
        });

        //Invalid
        //First Name
        cy.get('#form-input-firstName').should('be.visible').type('123')
        

        //Last Name
        cy.get('#form-input-lastName').should('be.visible').type('123')
        

        //Email
        cy.get('#form-input-email').should('be.visible').type('jun+QA2@foxholeqa')
        

        //Phone Number
        cy.get('#form-input-phoneMain').should('be.visible').type('fghsdff')
        

        //Password
        cy.get('#form-input-password').should('be.visible').type('123')
        

        //Repeat Password
        cy.get('#form-input-passwordConfirmation').should('be.visible').type('123')
        

        //Click the button to verify
        cy.get(':nth-child(2) > span > input').click()
        cy.get('.btn').click()

        //Verify Invalid input assertion
        //First Name
        cy.get('#form-input-firstName').should('have.class', 'is-invalid')
        cy.get(':nth-child(2) > :nth-child(1) > .invalid-feedback').should('have.text', 'Enter a valid name')

        //Last Name
        cy.get('#form-input-lastName').should('have.class', 'is-invalid')
        cy.get(':nth-child(2) > :nth-child(2) > .invalid-feedback').should('have.text', 'Enter a valid name')    

        //Email
        cy.get('#form-input-email').should('have.class', 'is-invalid')
        cy.get(':nth-child(3) > :nth-child(1) > .invalid-feedback').should('have.text', 'Email Address must be a valid email')    

        //Phone Number
        cy.get('#form-input-phoneMain').should('have.class', 'is-invalid')
        cy.get(':nth-child(3) > :nth-child(2) > .invalid-feedback').should('have.text', 'Enter a valid phone number')

        //Password
        cy.get('#form-input-password').should('have.class', 'is-invalid')
        cy.get(':nth-child(5) > :nth-child(1) > .invalid-feedback').should('have.text', 'Password must be at least 6 characters')

        //Date of birth
        cy.get('.col > label').should('have.class', 'is-invalid')  
        cy.get('.col > .invalid-feedback').should('have.text', 'Please enter a valid date.')


        //Reload to empty input then click button for Assertion
        cy.reload()
        cy.wait(3000)
        cy.get(':nth-child(2) > span > input').click()
        cy.get('.btn').click()


        //Verify empty input assertion
        //First Name
        cy.get('#form-input-firstName').should('have.class', 'is-invalid')
        cy.get(':nth-child(2) > :nth-child(1) > .invalid-feedback').should('have.text', 'First Name is a required field')

        //Last Name
        cy.get('#form-input-lastName').should('have.class', 'is-invalid')
        cy.get(':nth-child(2) > :nth-child(2) > .invalid-feedback').should('have.text', 'Last Name is a required field')    

        //Email
        cy.get('#form-input-email').should('have.class', 'is-invalid')
        cy.get(':nth-child(3) > :nth-child(1) > .invalid-feedback').should('have.text', 'Email Address is a required field')    

        //Phone Number
        cy.get('#form-input-phoneMain').should('have.class', 'is-invalid')
        cy.get(':nth-child(3) > :nth-child(2) > .invalid-feedback').should('have.text', 'Mobile Phone is a required field')

        //Password
        cy.get('#form-input-password').should('have.class', 'is-invalid')
        cy.get(':nth-child(5) > :nth-child(1) > .invalid-feedback').should('have.text', 'Password is a required field')

        //Repeat Password
        cy.get('#form-input-passwordConfirmation').should('have.class', 'is-invalid')
        cy.get(':nth-child(5) > :nth-child(2) > .invalid-feedback').should('have.text', 'Confirm Password is a required field')

        //Date of birth
        cy.get('.col > label').should('have.class', 'is-invalid')  
        cy.get('.col > .invalid-feedback').should('have.text', 'Please enter a valid date.')

        

        


    })

})