import LoginPage from '../pages/LoginPage'

describe('OrangeHRM Login Quiz 3', () => {

    const loginPage = new LoginPage()

    beforeEach(() => {
        loginPage.visit()
    })

    it('TC01 - Login valid + messages', () => {

        cy.intercept('GET', '**/core/i18n/messages').as('messages')

        loginPage.enterUsername('Admin')
        loginPage.enterPassword('admin123')
        loginPage.clickLogin()

        cy.wait('@messages')
        cy.location('pathname')
            .should('include', '/dashboard/index')
    })

    it('TC02 - Login valid + dashboard', () => {

        cy.intercept('GET', '**/dashboard/**').as('dashboard')

        loginPage.enterUsername('Admin')
        loginPage.enterPassword('admin123')
        loginPage.clickLogin()

        cy.wait('@dashboard')
    })

    it('TC03 - Login valid + time-at-work', () => {

        cy.intercept('GET', '**/time-at-work*').as('timeAtWork')

        loginPage.enterUsername('Admin')
        loginPage.enterPassword('admin123')
        loginPage.clickLogin()

        cy.wait('@timeAtWork')
    })

    it('TC04 - Login valid + action-summary', () => {

        cy.intercept('GET', '**/action-summary').as('actionSummary')

        loginPage.enterUsername('Admin')
        loginPage.enterPassword('admin123')
        loginPage.clickLogin()

        cy.wait('@actionSummary')
    })

    it('TC05 - Login valid + leaves', () => {

        cy.intercept('GET', '**/leaves*').as('leaves')

        loginPage.enterUsername('Admin')
        loginPage.enterPassword('admin123')
        loginPage.clickLogin()

        cy.wait('@leaves')
    })

    it('TC06 - Login valid + shortcuts', () => {

        cy.intercept('GET', '**/shortcuts').as('shortcuts')

        loginPage.enterUsername('Admin')
        loginPage.enterPassword('admin123')
        loginPage.clickLogin()

        cy.wait('@shortcuts')
    })

    it('TC07 - Login valid + subunit', () => {

        cy.intercept('GET', '**/subunit').as('subunit')

        loginPage.enterUsername('Admin')
        loginPage.enterPassword('admin123')
        loginPage.clickLogin()

        cy.wait('@subunit')
    })

    it('TC08 - Login valid + locations', () => {

        cy.intercept('GET', '**/locations').as('locations')

        loginPage.enterUsername('Admin')
        loginPage.enterPassword('admin123')
        loginPage.clickLogin()

        cy.wait('@locations')
    })

})