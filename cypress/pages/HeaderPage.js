import menu from '../selectors/header.js'

export class HeaderPage {

    clickCart() {
        cy.get(menu.cartBtn).click()
        cy.get(menu.title).should('have.text', 'Your Cart')
        return this
    }
}