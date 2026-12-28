import inventory from '../selectors/inventory.js'

export class InventoryPage{

    randomFromSample(min, max) {
        const itemOne = Math.floor(Math.random() * (max - min)) + min
        let itemTwo
        do {
            itemTwo =  Math.floor(Math.random() * (max - min)) + min
        } while (itemOne === itemTwo)
        return [itemOne, itemTwo]
    }

    getListLength() {
        return cy.get(inventory.inventoryList).children().its('length')
    }

    clickTwoRandomItems(){
        this.getListLength().then((count) => {
            cy.log(`Total items: ${count}`)
            const [itemOne, itemTwo] = this.randomFromSample(1,count)
            this.getItemById(itemOne).find('button','Add to CartPage').click()
            this.getItemById(itemTwo).find('button','Add to CartPage').click()
        })
    }

    clickEachItem(){
        var item = []
        cy.get(inventory.inventoryList).children().each(($el) => {
            item.push($el.text())
            cy.get($el).find('button','Add to CartPage').click()
        })
        return item
    }

    addCartByName(name) {
        //this.getItemByName(name).find('button').should('have.text','Add to cart').click()
        this.getItemByName(name).find('button', 'Add to CartPage').click()
        return this
    }
    removeCartByName(name){
        this.getItemByName(name).find('button','Remove').click()
        return this
    }
    getItemByName(name) {
        return cy.get(inventory.item).contains(inventory.itemName, name).closest(inventory.item)
    }
    getItemById(index) {
        return cy.get(inventory.inventoryList).children().eq(index-1)
    }
}
