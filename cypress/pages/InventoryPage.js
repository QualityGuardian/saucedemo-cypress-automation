class InventoryPage {
  title() {
    return cy.get('[data-test="title"]');
  }
  items() {
    return cy.get(".inventory_item");
  }
}

export const inventoryPage = new InventoryPage();
