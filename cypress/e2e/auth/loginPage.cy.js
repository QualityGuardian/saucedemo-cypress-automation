import { loginPage } from "../../pages/LoginPage";


beforeEach('Open application', () => {
    cy.visit('https://www.saucedemo.com/ ');
})

describe('Positive test cases - Login', () => {

    it('Login with valid credentials', () => {
        loginPage.enterValidUsername('standard_user');
        loginPage.enterValidPassword('secret_sauce');
        loginPage.clickOnLoginButton();

        // Assertions
        cy.url().should('include','/inventory');
        cy.get('[data-test="title"]').should('contain.text', 'Products');
        cy.get('.inventory_item').should('have.length', 6);

    });

    it('Login as locked out user', () => {
        loginPage.enterLockedUsername('locked_out_user');
        loginPage.enterValidPassword('secret_sauce');
        loginPage.clickOnLoginButton();

        // Assertions for error message
        cy.get('.error-message-container').should('be.visible');
        cy.get('.error-message-container').should('contain.text', 'Epic sadface: Sorry, this user has been locked out.');

    })

    it('Login with problematic username', () => {
        loginPage.enterProblemUsername('problem_user');
        loginPage.enterValidPassword('secret_sauce');
        loginPage.clickOnLoginButton();

        // Assertion problem with pictures

    })

    it('Login with performance problematic user', () => {
        loginPage.enterPerformanceGlitchusername('performance_glitch_user');
        loginPage.enterValidPassword('secret_sauce');
        loginPage.clickOnLoginButton();

        // Assertion for that delay

    })

    it('Login with error user', () => {
        loginPage.enterErrorUsername('error_user');
        loginPage.enterValidPassword('secret_sauce');
        loginPage.clickOnLoginButton();

    });

    it('Login with visual problematic user', () => {
        loginPage.enterVisualProblemUsername('visual_user');
        loginPage.enterValidPassword('secret_sauce');
        loginPage.clickOnLoginButton();

    })

});