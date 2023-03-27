/// <reference types="cypress" />

describe('Authentication', () => {
  beforeEach(() => {
    const users = Cypress.env('users');
    cy.wrap(users).as('users');
  });

  it('Allows users to login', () => {
    const { admin } = Cypress.env('users');
    cy.visit('/user/login');

    cy.get('#edit-name')
      .type(admin.username)
      .should('have.value', admin.username);

    cy.get('#edit-pass').type(admin.password, {
      log: false,
    });

    cy.get('#edit-submit').click();

    cy.location().should((location) => {
      expect(location.pathname).to.eq(
        `/user/${admin.uid}`
      );
    });
  });

  it('Prevents bad logins', () => {
    cy.visit('/user/login');

    cy.get('#edit-name')
      .type('fakeusername')
      .should('have.value', 'fakeusername');
    cy.get('#edit-pass').type('fakePass').should('have.value', 'fakePass');

    cy.get('#edit-submit').click();

    cy.get('.messages').should(
      'contain',
      'Unrecognized username or password'
    );
  });

  it('Allows all roles to login', function() {
    cy.loginAs(this.users.admin);
    cy.visit('/user');
    cy.location().should((location) => {
      expect(location.pathname).to.eq(`/user/${this.users.admin.uid}`);
    });

    cy.loginAs(this.users.author);
    cy.visit('/user');
    cy.location().should((location) => {
      expect(location.pathname).to.eq(`/user/${this.users.author.uid}`);
    });

    cy.loginAs(this.users.content_administrator);
    cy.visit('/user');
    cy.location().should((location) => {
      expect(location.pathname).to.eq(`/user/${this.users.content_administrator.uid}`);
    });

    cy.loginAs(this.users.editor);
    cy.visit('/user');
    cy.location().should((location) => {
      expect(location.pathname).to.eq(`/user/${this.users.editor.uid}`);
    });
  });
});
