import 'cypress-mercury-editor';

describe('Blog Post content type', () => {
  // Check for the existence of the contentAuthor, and delete it, thereby
  // removing any of its old content.
  beforeEach(() => {
    // NOTE: This will fail if any of the user's content is locked with content lock.
    // Use must unlock the content manually or `drush sqlq "TRUNCATE TABLE content_lock"` to clear all locks.
    cy.drush('user:cancel', ['contentAdmin'], { 'delete-content': true})
      .its('output')
      .should('match', /(\[notice\] Deleted user|\[warning\] Unable to load user)/gm)

    cy.wrap({
        machineName: 'blog_post',
        requiredDepartment: false,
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
    cy.corPopulateTitle('Cypress Blog Title');
    cy.corPopulateRevisionLog('Initial Draft');
    cy.corPopulatePrimaryImage();
    cy.corPopulateDepartment('"Parks, Recreation and Cultural Resources-Parks (33271)"');
    cy.corPopulateServiceUnit();
    cy.corPopulateCoreService();

    cy.get('#edit-field-text-teaser-0-value')
      .type('Example teaser text');
    cy.get('#edit-field-blog-series')
      .select('City Planning');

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
    cy.get('.messages-list').should('contain', 'Blog Post has been updated.');
    cy.meExitEditor();

    //
    // Check the path alias.
    // Blog: /blogs/[blog-series-title]/[node-title]
    //
    cy.location().should((location) => {
      expect(location.pathname).to.eq('/blogs/city-planning/cypress-blog-title');
    });

  });

});
