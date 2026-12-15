import { loginPage } from "../../pages/LoginPage";
import { inventoryPage } from "../../pages/InventoryPage";

describe("Login page", () => {
  beforeEach("Open application", () => {
    cy.visit("/");
  });

  it("Login with valid credentials", () => {
    loginPage.login("standard_user", "secret_sauce");

    // // Assertions
    cy.url().should("include", "/inventory");
    inventoryPage.title().should("contain.text", "Products");
    inventoryPage.items().should("have.length", 6);
  });

  it("Login as locked out user", () => {
    loginPage.login("locked_out_user", "secret_sauce");

    // Assertions for error message
    loginPage
      .errorMessage()
      .should("be.visible")
      .and(
        "contain.text",
        "Epic sadface: Sorry, this user has been locked out.",
      );
  });

  it("Login with problematic username", () => {
    loginPage.login("problem_user", "secret_sauce");

    // Assertion problem with pictures
    
  });

  it("Login with performance problematic user", () => {
    loginPage.login("performance_glitch_user", "secret_sauce");

    // Assertion for that delay
  });

  it("Login with error user", () => {
    loginPage.login("error_user", "secret_sauce");
  });

  it("Login with visual problematic user", () => {
    loginPage.login("visual_user", "secret_sauce");
  });
});
