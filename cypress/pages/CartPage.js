import cart from '../selectors/cart'

export class CartPage {

    getList() {
        return cy.get(cart.cartList).children(cart.item)
    }
    getItemByName(name) {
        return this.getList().contains(cart.itemName,name).closest(cart.item)
    }
    validateItems(name){
        this.getItemByName(name).within(()=>{
            cy.get(cart.cartQty).should('have.text', 1)
            cy.get(cart.itemName).should('have.text', name)
        })
        return this
    }
    clickCheckout() {
        cy.get(cart.checkoutBtn).click()
        cy.url().should('include', '/checkout-step-one.html')
        return this
    }
}