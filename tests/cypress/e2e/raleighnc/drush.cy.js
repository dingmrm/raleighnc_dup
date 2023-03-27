/// <reference types="cypress" />

context('Drush', () => {
  before(() => {
    // Clean up the authors created in any previous test runs.
    cy.drush('user:cancel', ['userA'], { 'delete-content': true })
      .its('warning')
      .should('contain', 'Unable to load user: userA');
  });

  it('Can run drush status', function () {
    cy.drush('status')
      .its('stdout')
      .should('match', /Drupal\s*bootstrap\s*:\s*Successful/gm);
  });

  it('Can create a user with role', function () {
    cy.createUserWithRole('userA', 'userApass', ['administrator'])
      .then((user) => {
        cy.wrap(user).its('username').should('eq', 'userA');
        cy.wrap(user).its('password').should('eq', 'userApass');
        cy.wrap(user).its('uid').should('match', /[0-9]+/);
      });
  });

  it('Can delete a user', function () {
    cy.drush('user:cancel', ['userA'], { 'delete-content': true})
      .its('warning')
      .should('match', /(All content created by userA will be deleted.)/gm);
  });
});
