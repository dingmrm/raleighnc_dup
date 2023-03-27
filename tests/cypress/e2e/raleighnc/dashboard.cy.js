/// <reference types="cypress" />

describe('Dashboard', () => {
  beforeEach(() => {
    const users = Cypress.env('users');
    cy.wrap(users).as('users');
  });

  it('respects dashboard permissions', function () {
    cy.request({
      url: '/admin/dashboard',
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(404);
    });

    cy.loginAs(this.users.admin);
    cy.request('/admin/dashboard').then((response) => {
      expect(response.status).to.eq(200);
    });

    cy.drupalLogout();

    cy.loginAs(this.users.author);
    cy.request('/admin/dashboard').then((response) => {
      expect(response.status).to.eq(200);
    });

  });
});
