import Logger from '../support/logger'

const apiUrl = Cypress.expose('apiUrl')
const now = new Date()
const today = now.toLocaleDateString('en-CA')

describe('API Automation Challenge', () => {
    it('Create, Update and Delete a booking in restful-booker', () => {
        cy.env(['apiUser','apiPass']).then(({apiUser,apiPass}) => {
            Logger.step('Get Auth Token: POST')
            cy.request({
                method: 'POST',                                 //Create token
                url: `${apiUrl}/auth`,
                body: {
                    username: apiUser,
                    password: apiPass
                }
            }).then((response) => {
                expect(response.status).equal(200)
                expect(response.body).to.have.property('token')
                const auth = response.body.token
                cy.fixture('booking').then((fixture_Booking) => {
                    Logger.step('Create Booking: POST')
                    cy.request({
                        method: 'POST',                         //Create  booking
                        url: `${apiUrl}/booking`,
                        body: fixture_Booking
                    }).then((response) => {
                        expect(response.status).equal(200)
                        expect(response.body).to.have.property('bookingid')
                        const bookId = response.body.bookingid
                        // cy.log(`Current Date: ${today}`)
                        fixture_Booking.bookingdates.checkout = today
                        Logger.step('Update Booking: PUT')
                        cy.request({                            //Update booking/:id
                            method: 'PUT',
                            url: `${apiUrl}/booking/${bookId}`,
                            headers: {
                                Cookie : `token=${auth}`
                            },
                            body:fixture_Booking
                        }).then((response) => {
                            expect(response.status).equal(200)
                            //validate checkout equals Today Date
                            expect(response.body.bookingdates).to.have.property('checkout', today)
                            Logger.step('Remove Booking: DELETE')
                            cy.request({                        //Delete Booking/:id
                                method: 'DELETE',
                                url: `${apiUrl}/booking/${bookId}`,
                                headers: {
                                    Cookie : `token=${auth}`
                                }
                            }).then((response) => {
                                expect(response.status).equal(201)
                                Logger.step('Fail test get removed Booking: GET')
                                cy.request({
                                    method: 'GET',               //Negative test 404
                                    url: `${apiUrl}/booking/${bookId}`,
                                    failOnStatusCode: false
                                }).then((response) => {
                                    expect(response.status).equal(404)
                                })
                            })
                        })
                    })
                })
            })
        })
    })
})