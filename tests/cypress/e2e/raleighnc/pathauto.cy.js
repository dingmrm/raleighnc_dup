describe('Pathauto', () => {
  // Check for the existence of the orgUnitAuthor, and delete it, thereby
  // removing any of its old content.
  beforeEach(() => {
    const users = Cypress.env('users');
    cy.wrap(users).as('users');
    cy.drush('user:cancel', ['orgUnitAuthor'], { 'delete-content': true})
      .its('notice')
      .should('match', /(Deleted user|Unable to load user)/gm);
  });

  // it('Checks if Organizational Units have proper pathauto', function() {
  //   // Provide
  //   cy.wrap([
  //     {
  //       unit:  'City Clerk',
  //       unitType: 'Department',
  //       alias: '/departments/city-clerk'
  //     },
  //     {
  //       unit: 'City Clerk',
  //       unitType: 'Board or Commission',
  //       alias: '/city-clerk/example-cypress-organization-board-commission'
  //     },
  //     {
  //       unit:  'City Clerk',
  //       unitType: 'Department Unit',
  //       alias: '/city-clerk/example-cypress-organization-department-unit'
  //     },
  //     {
  //       unit:  'City Clerk',
  //       unitType: 'Council Committee',
  //       alias: '/city-clerk/example-cypress-organization-council-committee'
  //     },
  //     {
  //       unit:  'City Clerk',
  //       unitType: 'Office',
  //       alias: '/city-clerk/example-cypress-organization-office'
  //     },
  //     {
  //       unit: 'City Clerk',
  //       unitType: 'Service Unit',
  //       alias: '/city-clerk/service-unit/example-cypress-organization-service-unit'
  //     }
  //   ]).as('orgUnits');

  //   // Create orgUnitAuthor
  //   cy.createUserWithRole('orgUnitAuthor', 'orgUnitAuthorPass', ['author', 'content_administrator'])
  //     .as('orgUnitAuthor');

  //   // Login as orgUnitAuthor
  //   cy.get('@orgUnitAuthor').then(user => cy.loginAs(user));

  //   // Loop over the orgUnits, making edits, saving and visiting the page to verify it redirects to the correct alias
  //   cy.get('@orgUnits').each((orgUnit) => {
  //     cy.visit('/node/add/organizational_unit');
  //     cy.get('#edit-title-0-value')
  //       .type(`Example Cypress Organization ${orgUnit.unitType}`);
  //     cy.get('#edit-field-organizational-unit')
  //       .select(orgUnit.unit);
  //     cy.get('#edit-field-organizational-unit-type')
  //       .select(orgUnit.unitType);
  //     cy.get('#edit-moderation-state-0-state')
  //       .select('Draft');
  //     cy.get('#edit-revision-log-0-value')
  //       .type('test');
  //     cy.get('#edit-submit').click();
  //     cy.location().should((location) => {
  //       expect(location.pathname).to.eq(orgUnit.alias);
  //     });
  //   });
  // });
});

