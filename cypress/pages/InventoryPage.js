class InventoryPage {
  title() {
    return cy.get('[data-test="title"]');
  }
  items() {
    return cy.get(".inventory_item");
  }

  productImages() { return cy.get('.inventory_item_img img'); }


  


}

export const inventoryPage = new InventoryPage();
