import 'cypress-mercury-editor';

describe('Organizational Unit content type', () => {
  // Check for the existence of the contentAuthor, and delete it, thereby
  // removing any of its old content.
  beforeEach(() => {
    // NOTE: This will fail if any of the user's content is locked with content lock.
    // Use must unlock the content manually or `drush sqlq "TRUNCATE TABLE content_lock"` to clear all locks.
    cy.drush('user:cancel', ['contentAdmin'], { 'delete-content': true})
      .its('output')
      .should('match', /(\[notice\] Deleted user|\[warning\] Unable to load user)/gm)

    cy.wrap({
        machineName: 'organizational_unit',
        requiredDepartment: true,
        requiredCoreService: true,
      },
    ).as('bundle');

    // Provide Org Units to test
    cy.wrap([
      {
        unit:  'City Clerk (33886)',
        unitType: 'Department',
        alias: '/departments/city-clerk'
      },
      {
        unit: 'City Clerk (33886)',
        unitType: 'Board or Commission',
        alias: '/city-clerk/example-cypress-organization-board-or-commission'
      },
      {
        unit:  'City Clerk (33886)',
        unitType: 'Department Unit',
        alias: '/city-clerk/example-cypress-organization-department-unit'
      },
      {
        unit:  'City Clerk (33886)',
        unitType: 'Council Committee',
        alias: '/city-clerk/example-cypress-organization-council-committee'
      },
      {
        unit:  'City Clerk (33886)',
        unitType: 'Office',
        alias: '/city-clerk/example-cypress-organization-office'
      },
      {
        unit: 'City Clerk (33886)',
        unitType: 'Service Unit',
        alias: '/city-clerk/service-unit/example-cypress-organization-service-unit'
      }
    ]).as('orgUnits');
  });

  it('Uses the Mercury Editor interface', function() {
    // Create contentAdmin
    cy.createUserWithRole('contentAdmin', 'contentAdminpass', ['author', 'content_administrator'])
      .as('contentAdmin');

    // Login as contentAdmin
    cy.get('@contentAdmin').then(user => cy.loginAs(user));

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
    cy.get('.layout-paragraphs-component-form [data-drupal-selector="edit-field-stories-text-formatted-0-value"]')
      .typeCkeditor('Example text');
    cy.meSaveComponent().then((component) => {
      cy.wrap(component).should('contain', 'Example text');
    });

    // Loop over the orgUnits, making edits, saving and visiting the page to verify it redirects to the correct alias
    cy.get('@orgUnits').each((orgUnit, index) => {
      if (index > 0) {
        cy.get('a[title="Edit Page"]')
          .click();
        cy.location().should((location) => {
          expect(location.pathname).to.contain(
            `/mercury-editor/`
          );
        });
      }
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
    });

  });

});
