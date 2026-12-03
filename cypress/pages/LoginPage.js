


class LoginPage{

    // valid user
    enterValidUsername(validUsername) {
        cy.get('#user-name').clear().type(validUsername);
    }

    enterValidPassword(validPassword) {
        cy.get('#password').clear().type(validPassword);
    }

    clickOnLoginButton() {
        cy.get('#login-button').click();
    }

    // locked out user
    enterLockedUsername(lockedUsername) {
        cy.get('#user-name').clear().type('locked_out_user');
    }

    // problem user
    enterProblemUsername(problemUsername) {
        cy.get('#user-name').clear().type(problemUsername);
    }

    // performance glitch user - uloguje se ali sa delay-em
    enterPerformanceGlitchusername(performanceUsername) {
        cy.get('#user-name').clear().type(performanceUsername);
    }

    // error user, there is an error in app
    enterErrorUsername(errroUsername) {
        cy.get('#user-name').clear().type(errroUsername);
    }

    // visual problematic user
    enterVisualProblemUsername(visualUsername) {
        cy.get('#user-name').clear().type(visualUsername);
    }

}

export const loginPage = new LoginPage();