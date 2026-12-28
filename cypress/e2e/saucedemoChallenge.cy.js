import Logger from '../support/logger'

import {LoginPage} from '../pages/LoginPage.js'
import {InventoryPage} from '../pages/InventoryPage.js'
import {HeaderPage} from '../pages/HeaderPage.js'
import {CartPage} from '../pages/CartPage.js'
import {CheckoutPage} from '../pages/CheckoutPage'

describe('UI Challenge flow for BEON Tech: saucedemo.com', () => {
  const loginPage = new LoginPage()
  const inventoryPage = new InventoryPage()
  const headerPage = new HeaderPage()
  const cartPage = new CartPage()
  const checkoutPage = new CheckoutPage()

  it('Login : Successful Login to Swag Labs', () => {
    cy.env(['uiUser','uiPass']).then(({uiUser,uiPass}) => {
      cy.fixture('checkout').then((checkout) => {
        Logger.step('Login to SauceDome')
        loginPage.visit()
        loginPage.login(uiUser,uiPass)
        Logger.success('Login completed successfully')

        Logger.step('Add 2 items by Name')
        inventoryPage.addCartByName(checkout.titleItem)
        inventoryPage.addCartByName(checkout.titleItem2)
        //inventoryPage.clickTwoRandomItems()
        Logger.success('Items Successfully Added')

        Logger.step('Go to cart and validate items and Qty')
        headerPage.clickCart()
        cartPage.validateItems(checkout.titleItem)
        cartPage.validateItems(checkout.titleItem2)
        cartPage.clickCheckout()
        Logger.step('Validation successful')

        Logger.step('Complete checkout form')
        checkoutPage.fillUpForm(checkout.firstname, checkout.lastname, checkout.zipcode)
        Logger.step('Completed form and clicked Continue')


        cartPage.validateItems(checkout.titleItem)
        cartPage.validateItems(checkout.titleItem2)
        checkoutPage.clickFinish()
        Logger.step('Successfully Completed checkout form')

        Logger.step('Validate Checkout: Complete')
        checkoutPage.validateOrderComplete()
        Logger.step('Successfully validate Checkout: Complete')
      })
    })
  })
})
