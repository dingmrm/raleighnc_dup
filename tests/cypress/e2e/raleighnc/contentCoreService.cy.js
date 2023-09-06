import 'cypress-mercury-editor';

describe('Core Service content type', () => {
  // Check for the existence of the contentAuthor, and delete it, thereby
  // removing any of its old content.
  beforeEach(() => {
    // NOTE: This will fail if any of the user's content is locked with content lock.
    // Use must unlock the content manually or `drush sqlq "TRUNCATE TABLE content_lock"` to clear all locks.
    cy.drush('user:cancel', ['contentAdmin'], { 'delete-content': true})
      .its('output')
      .should('match', /(\[notice\] Deleted user|\[warning\] Unable to load user)/gm)

    cy.wrap({
        machineName: 'service_core',
        requiredDepartment: true,
        requiredCoreService: true,
      },
    ).as('bundle');
  });

  it('Uses the Mercury Editor interface', function() {
    // Create testAdmin
    cy.createUserWithRole('testAdmin', 'testAdminpass', ['administrator'])
      .as('testAdmin');

    // Login as testAdmin
    cy.get('@testAdmin').then(user => cy.loginAs(user));

    //
    // Edit the page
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
    cy.corPopulateTitle('Cypress Core Service Title');
    cy.corPopulateRevisionLog('Initial Draft');
    cy.corPopulatePrimaryImage();
    cy.get('#edit-field-icon')
      .select('Arts');
    cy.corPopulateDepartment('Planning and Development (51761)');

    //
    // Save the page and exit.
    //
    cy.meSavePage();
    cy.get('.messages-list').should('contain', 'Core Service has been updated.');
    cy.meExitEditor();

    //
    // Check the path alias.
    // Core Service: /[node-title]
    //
    cy.location().should((location) => {
      expect(location.pathname).to.eq('/cypress-core-service-title');
    });

  });

});
