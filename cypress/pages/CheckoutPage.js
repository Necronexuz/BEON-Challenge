import checkout from '../selectors/checkout.js'

export class CheckoutPage {
    typeFirstName(firstName){
        cy.get(checkout.firstName).type(firstName)
        return this
    }
    typeLastName(lastName){
        cy.get(checkout.lastName).type(lastName)
        return this
    }
    typeZipcode(zipcode){
        cy.get(checkout.zipCode).type(zipcode)
        return this
    }

    fillUpForm(firstName, lastName, zipCode){
        this.typeFirstName(firstName)
        this.typeLastName(lastName)
        this.typeZipcode(zipCode)
        this.clickContinue()
    }

    clickContinue(){
        cy.get(checkout.continueBtn).click()
        cy.url().should('include', '/checkout-step-two.html')
        return this
    }
    clickFinish() {
        cy.get(checkout.finishBtn).click()
        cy.url().should('include', '/checkout-complete.html')
        return this
    }
    validateOrderComplete(){
        cy.get(checkout.completeHeader).should('have.text', 'Thank you for your order!')
        cy.get(checkout.completeText).should('have.text', 'Your order has been dispatched, and will arrive just as fast as the pony can get there!')
        return this
    }
}