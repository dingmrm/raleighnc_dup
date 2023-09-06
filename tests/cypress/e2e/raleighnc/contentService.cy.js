import 'cypress-mercury-editor';

describe('Service content type', () => {
  // Check for the existence of the contentAuthor, and delete it, thereby
  // removing any of its old content.
  beforeEach(() => {
    // NOTE: This will fail if any of the user's content is locked with content lock.
    // Use must unlock the content manually or `drush sqlq "TRUNCATE TABLE content_lock"` to clear all locks.
    cy.drush('user:cancel', ['contentAdmin'], { 'delete-content': true})
      .its('output')
      .should('match', /(\[notice\] Deleted user|\[warning\] Unable to load user)/gm)

    cy.wrap({
        machineName: 'service',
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
    cy.corPopulateTitle('Cypress Service Title');
    cy.get('#edit-field-subtitle-0-value')
      .type('Example Cypress Service Subtitle');
    cy.corPopulateRevisionLog('Initial Draft');
    cy.corPopulatePrimaryImage();
    cy.corPopulateDepartment();
    cy.corPopulateServiceUnit();
    cy.corPopulateCoreService();

    // Type into ckeditor field
    cy.get('#edit-field-contact-0-format--2')
      .select('unrestricted_html');
    cy.get('#edit-field-contact-0-value')
      .type('Example Cypress Service Contact');
    cy.get('#edit-field-contact-0-value')
      .should('have.value', 'Example Cypress Service Contact');

    //
    // Populate ME content
    //
    cy.meAddComponent('stories_text');
    cy.get('.layout-paragraphs-component-form [data-drupal-selector="edit-field-stories-text-formatted-0-value"]')
      .typeCkeditor('Example text');
    cy.meSaveComponent().then((component) => {
      cy.wrap(component).should('contain', 'Example text');
    });

    //
    // Save the page and exit.
    cy.meSavePage();
    cy.get('.messages-list').should('contain', 'Service has been updated.');
    cy.meExitEditor();

    //
    // Check the path alias.
    // Service: /[core-service-title]/services/[node-title]
    //
    cy.location().should((location) => {
      expect(location.pathname).to.eq('/parks/services/cypress-service-title');
    });

  });

});
