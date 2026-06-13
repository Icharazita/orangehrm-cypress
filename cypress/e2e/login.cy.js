import LoginPage from '../pages/LoginPage.js'
describe('OrangeHRM Login', () => {

    const loginPage = new LoginPage()

    it('Login dengan username dan password valid', () => {

        loginPage.visit()
        loginPage.enterUsername('Admin')
        loginPage.enterPassword('admin123')
        loginPage.clickLogin()

        cy.location('pathname').should('include', '/dashboard/index')

    })

})