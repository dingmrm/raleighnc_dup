/// <reference types="cypress" />

describe('Authentication', () => {
  beforeEach(() => {
    const user = {
      username: 'cypressAuth',
      password: 'cypressAuthpass'
    };

    cy.wrap(user).as('user');

    // Clean up the authors created in any previous test runs.
    cy.drush('user:cancel', ['cypressAuth'], { 'delete-content': true})
     .its('output')
     .should('match', /(\[notice\] Message: Account \/cypressAuth\/ has been deleted|\[warning\] Unable to load user)/gm)
  });

  it('Allows users to login', () => {
    const user = {
      username: 'cypressAuth',
      password: 'cypressAuthpass'
    };

    // Create cypressAuth
    cy.createUserWithRole(user.username, user.password, ['author'])
      .as('cypressAuth');

    cy.visit('/user/login');

    cy.get('#edit-name')
      .type(user.username)
      .should('have.value', user.username);

    cy.get('#edit-pass').type(user.password, {
      log: false,
    });

    cy.get('#edit-submit').click();

    cy.get('@cypressAuth').then((cypressAuth) => {
      cy.location().should((location) => {
        expect(location.pathname).to.eq(
          `/user/${cypressAuth.uid}`
        );
      });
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

  it('Allows admin to login', function() {
    // Create cypressAuth
    cy.get('@user').then(user => {
      cy.createUserWithRole(user.username, user.password, ['author'])
        .as('cypressAuth');
    });

    cy.get('@cypressAuth').then((cypressAuth) => {
      cy.loginAs(cypressAuth);
      cy.visit('/user');
      cy.location().should((location) => {
        expect(location.pathname).to.eq(`/user/${cypressAuth.uid}`);
      });
    });
  })

  it('Allows author to login', function() {
    // Create cypressAuth
    cy.get('@user').then(user => {
      cy.createUserWithRole(user.username, user.password, ['author'])
        .as('cypressAuth');
    });

    cy.get('@cypressAuth').then((cypressAuth) => {
      cy.loginAs(cypressAuth);
      cy.visit('/user');
      cy.location().should((location) => {
        expect(location.pathname).to.eq(`/user/${cypressAuth.uid}`);
      });
    });
  })

  it('Allows content administrator to login', function() {
    // Create cypressAuth
    cy.get('@user').then(user => {
      cy.createUserWithRole(user.username, user.password, ['author'])
        .as('cypressAuth');
    });

    cy.get('@cypressAuth').then((cypressAuth) => {
      cy.loginAs(cypressAuth);
      cy.visit('/user');
      cy.location().should((location) => {
        expect(location.pathname).to.eq(`/user/${cypressAuth.uid}`);
      });
    });
  })

  it('Allows editor to login', function() {
    // Create cypressAuth
    cy.get('@user').then(user => {
      cy.createUserWithRole(user.username, user.password, ['author'])
        .as('cypressAuth');
    });

    cy.get('@cypressAuth').then((cypressAuth) => {
      cy.loginAs(cypressAuth);
      cy.visit('/user');
      cy.location().should((location) => {
        expect(location.pathname).to.eq(`/user/${cypressAuth.uid}`);
      });
    });
  })
});
