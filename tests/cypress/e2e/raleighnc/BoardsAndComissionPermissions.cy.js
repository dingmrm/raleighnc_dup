import 'cypress-mercury-editor';

describe('Boards and commission Permissions', () => {
  // Check for the existence of the contentAuthor, and delete it, thereby
  // removing any of its old content.
  beforeEach(() => {
    // NOTE: This will fail if any of the user's content is locked with content lock.
    // Use must unlock the content manually or `drush sqlq "TRUNCATE TABLE content_lock"` to clear all locks.
    cy.deleteUser('contentAdmin');
    cy.deleteUser('contentAuthor');
    cy.deleteUser('contentEditor');

    cy.wrap({
        machineName: 'organizational_unit',
        requiredDepartment: true,
        requiredCoreService: true,
      },
    ).as('bundle');

    // Provide Org Units to test
    cy.wrap({
      department: {
        unit:  'City Clerk (33886)',
        unitType: 'Department',
        alias: '/departments/city-clerk'
      },
      board: {
        unit: 'City Clerk (33886)',
        unitType: 'Board or Commission',
        alias: '/city-clerk/example-cypress-organization-board-or-commission'
      }
    }).as('orgUnits');
  });

  it('Only allow authors and editors to edit Boards and Commisions', function() {
    // Create contentAdmin
    cy.createUserWithRole('contentAdmin', 'contentAdminpass', ['author', 'content_administrator'])
      .as('contentAdmin');

    // Login as contentAdmin
    cy.get('@contentAdmin').then(user => cy.loginAs(user));

    // Loop over the orgUnits, making edits, saving and visiting the page to verify it redirects to the correct alias
    cy.get('@orgUnits').then(orgUnits => {
      Object.values(orgUnits).forEach((orgUnit) => {
        //
        // Edit the organizational_unit
        //
        cy.get('@bundle').then(bundle => {
          cy.visit(`/node/add/${bundle.machineName}`);
        });

        //
        // Confirm ME is enabled for this content type.
        //
        cy.location().should((location) => {
          expect(location.pathname).to.contain(
            `/mercury-editor/`
          );
        });

        //
        // Populate required fields.
        //
        cy.corPopulateRevisionLog('Initial Draft');
        cy.corPopulatePrimaryImage();

        //
        // Populate ME content
        //
        cy.meAddComponent('stories_text');
        cy.meSetCKEditor5Value('field-stories-text-formatted', 'Example text');
        cy.meSaveComponent().then((component) => {
          cy.wrap(component).should('contain', 'Example text');
        });

        cy.corPopulateTitle(`Example Cypress Organization ${orgUnit.unitType}`);
        cy.get('#edit-field-organizational-unit-0-target-id')
          .type(orgUnit.unit);
        cy.get('#edit-field-organizational-unit-type')
          .select(orgUnit.unitType);
        cy.get('#edit-moderation-state-0-state')
          .select('Draft');
        cy.get('#edit-revision-log-0-value')
          .type(`Test ${orgUnit.unitType} path alias.`);

        cy.meSavePage();
        cy.get('.messages-list').should('contain', 'Organizational Unit has been updated.');
        cy.meExitEditor();

        cy.location().should((location) => {
          expect(location.pathname).to.eq(orgUnit.alias);
        });

        // Should be able to view revisions.
        cy.get('.c-tabs__item > a').contains('Revisions')
          .click();
        cy.get('h1.page-title').should('contain', 'Revisions for');
        cy.get('tr.revision-current > td').should('exist');
      });
    });

    // Create contentAuthor
    cy.createUserWithRole('contentAuthor', 'contentAuthorpass', ['author'])
      .as('contentAuthor');

    // Login as contentAuthor
    cy.get('@contentAuthor').then(user => cy.loginAs(user));

    cy.visit('/departments/city-clerk');
    cy.get('.c-tabs__item > a').contains('Edit')
      .should('not.exist');
    cy.visit('/city-clerk/example-cypress-organization-board-or-commission');
    cy.get('.c-tabs__item > a').contains('Edit')
      .click();
    cy.get('#edit-field-organizational-unit-type').should('not.exist');
    cy.meExitEditor();

    // Create contentEditor
    cy.createUserWithRole('contentEditor', 'contentEditorpass', ['editor'])
      .as('contentEditor');

    // Login as contentEditor
    cy.get('@contentEditor').then(user => cy.loginAs(user));

    cy.visit('/departments/city-clerk');
    cy.get('.c-tabs__item > a').contains('Edit')
      .should('not.exist');
    cy.visit('/city-clerk/example-cypress-organization-board-or-commission');
    cy.get('.c-tabs__item > a').contains('Edit')
      .click();
    cy.get('#edit-field-organizational-unit-type').should('not.exist');
    cy.meExitEditor();

    // Should be able to view revisions.
    cy.visit('/departments/city-clerk');
    cy.get('.c-tabs__item > a').contains('Revisions')
      .click();
    cy.get('h1.page-title').should('contain', 'Revisions for');
    cy.get('tr.revision-current > td').should('exist');
  });
});
