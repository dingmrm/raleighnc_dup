import 'cypress-mercury-editor';

describe('Project content type', () => {
  // Check for the existence of the contentAuthor, and delete it, thereby
  // removing any of its old content.
  beforeEach(() => {
    // NOTE: This will fail if any of the user's content is locked with content lock.
    // Use must unlock the content manually or `drush sqlq "TRUNCATE TABLE content_lock"` to clear all locks.
    cy.drush('user:cancel', ['contentAdmin'], { 'delete-content': true})
      .its('output')
      .should('match', /(\[notice\] Deleted user|\[warning\] Unable to load user)/gm)

    cy.wrap({
        machineName: 'project',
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
    cy.corPopulateTitle('Cypress Project Title');
    cy.get('#edit-field-subtitle-0-value')
      .type('Example Cypress Project Subtitle');
    cy.corPopulateRevisionLog('Initial Draft');
    cy.corPopulatePrimaryImage();
    cy.corPopulateDepartment();
    cy.corPopulateServiceUnit();
    cy.corPopulateCoreService('Parks (41)');
    cy.get('#edit-field-project-type')
      .select('Affordable Housing');
    cy.get('#edit-field-project-funding')
      .select('Public Arts');
    cy.get('#edit-field-project-status')
      .select('Complete');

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
    cy.get('.messages-list').should('contain', 'Project has been updated.');
    cy.meExitEditor();

    //
    // Check the path alias.
    // Project: /projects/[node-title]
    //
    cy.location().should((location) => {
      expect(location.pathname).to.eq('/projects/cypress-project-title');
    });

  });

});
