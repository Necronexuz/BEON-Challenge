class Logger {

    static step(message) {
        cy.log(`**STEP:** ${message}`)
    }

    static info(message) {
        cy.log(`INFO: ${message}`)
    }

    static success(message) {
        cy.log(`SUCCESS: ${message}`)
    }

}
export default Logger