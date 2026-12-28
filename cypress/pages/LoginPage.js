import login from '../selectors/login.js'

export class LoginPage {

    visit(){
        cy.visit('/')
        return this
    }

    typeUser(user) {
        cy.get(login.userField).type(user)
        return this
    }

    typePassword(password) {
        cy.get(login.passField).type(password)
        return this
    }

    clickLogin() {
        cy.get(login.loginBtn).click()
        return this
    }

    login(user, password) {
        this.typeUser(user)
        this.typePassword(password)
        this.clickLogin()
        cy.url().should('include', '/inventory.html')
        return this
    }

    assertError(message) {
        cy.get(login.errorMessage)
            .should('be.visible')
            .and('contain.text', message)
        return this
    }
}
