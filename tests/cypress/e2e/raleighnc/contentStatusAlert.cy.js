import 'cypress-mercury-editor';

describe('Status Alert content type', () => {
  // Check for the existence of the contentAuthor, and delete it, thereby
  // removing any of its old content.
  beforeEach(() => {
    // NOTE: This will fail if any of the user's content is locked with content lock.
    // Use must unlock the content manually or `drush sqlq "TRUNCATE TABLE content_lock"` to clear all locks.
    cy.drush('user:cancel', ['contentAdmin'], { 'delete-content': true})
      .its('output')
      .should('match', /(\[notice\] Deleted user|\[warning\] Unable to load user)/gm)

    cy.wrap({
        machineName: 'status_alert',
        requiredDepartment: true,
        requiredCoreService: true,
      },
    ).as('bundle');
  });

  it('Uses the Mercury Editor interface', function() {
    // Create contentAdmin
    cy.createUserWithRole('contentAdmin', 'contentAdminpass', ['author', 'content_administrator'])
      .as('contentAdmin');

    // Login as contentAdmin
    cy.get('@contentAdmin').then(user => cy.loginAs(user));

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
    cy.corPopulateTitle('Cypress Status Alert Title');
    cy.get('#edit-field-subtitle-0-value')
      .type('Example Cypress Status Alert Subtitle');
    cy.corPopulateRevisionLog('Initial Draft');
    cy.corPopulateDepartment();
    cy.corPopulateServiceUnit();
    cy.corPopulateCoreService();
    cy.get('#edit-unpublish-on-0-value-date')
      .type('2024-12-31');

    //
    // Save the page and exit.
    cy.meSavePage();
    cy.get('.messages-list').should('contain', 'Status Alert has been updated.');
    cy.meExitEditor();

    //
    // Check the path alias.
    // Status Alert: /status-alerts/[node-title]
    //
    cy.location().should((location) => {
      expect(location.pathname).to.eq('/status-alerts/cypress-status-alert-title');
    });

  });

});
