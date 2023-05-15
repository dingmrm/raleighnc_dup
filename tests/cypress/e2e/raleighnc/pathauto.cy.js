describe('Pathauto', () => {
  // Check for the existence of the pathAutoAdmin, and delete it, thereby
  // removing any of its old content.
  beforeEach(() => {
    const users = Cypress.env('users');
    cy.wrap(users).as('users');
    cy.drush('user:cancel', ['pathAutoAdmin'], { 'delete-content': true})
  });

  /**
    Pathauto setttings for non-organizational unit nodes
    Alert: /alerts/[node-title]
    Blog: /blogs/[blog-series-title]/[node-title]
    Core Service: /[node-title]
    Event: /[core-service-title]/events/[node-title]
    News: /[core-service-title]/news/[node-title]
    Page: /[core-service-title]/[node-title]
    Place: /[core-service-title]/places/[node-title]
    Project: /projects/[node-title]
    Service: /[core-service-title]/services/[node-title]
    Status Alert: /status-alerts/[node-title]
    Support Page: /[core-service-title]/services/[supported-service-title]/[node-title]
    */

  it('Has the correct path alias for Alert nodes', function() {
    // Alert: /alerts/[node-title]

    // Create pathAutoAdmin
    cy.createUserWithRole('pathAutoAdmin', 'pathAutoAdminPass', ['administrator'])
      .as('pathAutoAdmin');

    // Login as pathAutoAdmin
    cy.get('@pathAutoAdmin').then(user => cy.loginAs(user));

      cy.visit('/node/add/alert');
      cy.get('#edit-title-0-value')
        .type('Example Cypress Alert');
      cy.get('#edit-field-alert-type')
        .select('Emergency');
      cy.get('#edit-field-department-0-target-id')
        .type('Planning and Development (51761)');
      cy.get('#edit-field-core-service-0-target-id')
        .type('Parks (41)');
      cy.get('[data-drupal-selector="edit-revision-log-0-value"]')
        .type('Cypress Path Alias Test')
        .should('have.value', 'Cypress Path Alias Test');
      cy.get('#edit-submit').click();
      cy.location().should((location) => {
        expect(location.pathname).to.eq('/alerts/example-cypress-alert');
      });
  });

  it('Has the correct path alias for Blog nodes', function() {
    // Blog: /blogs/[blog-series-title]/[node-title]

    // Create pathAutoAdmin
    cy.createUserWithRole('pathAutoAdmin', 'pathAutoAdminPass', ['administrator'])
      .as('pathAutoAdmin');

    // Login as pathAutoAdmin
    cy.get('@pathAutoAdmin').then(user => cy.loginAs(user));

    // Create a Blog node
    cy.visit('/node/add/blog_post');
    cy.get('#edit-title-0-value')
      .type('Example Cypress Blog');
    cy.get('#edit-field-text-teaser-0-value')
      .type('Example Cypress Blog Teaser');
    cy.get('#edit-field-blog-series')
      .select('City Planning');
    cy.get('#edit-field-core-service-0-target-id')
      .type('Parks (41)');
    cy.get('[data-drupal-selector="edit-revision-log-0-value"]')
      .type('Cypress Path Alias Test')
      .should('have.value', 'Cypress Path Alias Test');
    cy.get('#edit-submit').click();
    cy.location().should((location) => {
      expect(location.pathname).to.eq('/blogs/city-planning/example-cypress-blog');
    });
  });

  it('Has the correct path alias for Core Service nodes', function() {
    // Core Service: /[node-title]

      // Create pathAutoAdmin
    cy.createUserWithRole('pathAutoAdmin', 'pathAutoAdminPass', ['administrator'])
      .as('pathAutoAdmin');

    // Login as pathAutoAdmin
    cy.get('@pathAutoAdmin').then(user => cy.loginAs(user));

    // Create a Core Service node
    cy.visit('/node/add/service_core');
    cy.get('#edit-title-0-value')
      .type('Example Cypress Core Service');
    cy.get('#edit-field-icon')
      .select('Arts');
    cy.get('#edit-field-department-0-target-id')
      .type('Planning and Development (51761)');
    cy.get('[data-drupal-selector="edit-revision-log-0-value"]')
      .type('Cypress Path Alias Test')
      .should('have.value', 'Cypress Path Alias Test');
    cy.get('#edit-submit').click();
    cy.location().should((location) => {
      expect(location.pathname).to.eq('/example-cypress-core-service');
    });
  });

  it('Has the correct path alias for Event nodes', function() {
    // Event: /[core-service-title]/events/[node-title]

      // Create pathAutoAdmin
    cy.createUserWithRole('pathAutoAdmin', 'pathAutoAdminPass', ['administrator'])
      .as('pathAutoAdmin');

    // Login as pathAutoAdmin
    cy.get('@pathAutoAdmin').then(user => cy.loginAs(user));

    // Create an Event node
    cy.visit('/node/add/event');
    cy.get('#edit-title-0-value')
      .type('Example Cypress Event');
    cy.get('#edit-field-event-type')
      .select('Boards and Commissions');
    cy.get('#edit-field-date-0-value-date')
      .type('2024-02-01');
    cy.get('#edit-field-date-0-end-value-date')
      .type('2024-02-01');
    cy.get('#edit-field-department-0-target-id')
      .type('Planning and Development (51761)');
    cy.get('#edit-field-core-service-0-target-id')
      .type('Parks (41)');
    cy.get('[data-drupal-selector="edit-revision-log-0-value"]')
      .type('Cypress Path Alias Test')
      .should('have.value', 'Cypress Path Alias Test');
    cy.get('#edit-submit').click();
    cy.location().should((location) => {
      expect(location.pathname).to.eq('/parks/events/example-cypress-event');
    });
  });

  it('Has the correct path alias for News nodes', function() {
    // News: /[core-service-title]/news/[node-title]

    cy.createUserWithRole('pathAutoAdmin', 'pathAutoAdminPass', ['administrator'])
      .as('pathAutoAdmin');

    // Login as pathAutoAdmin
    cy.get('@pathAutoAdmin').then(user => cy.loginAs(user));

    // Create a News node
    cy.visit('/node/add/news');
    cy.get('#edit-title-0-value')
      .type('Example Cypress News');

    // Add an image
    cy.get('#edit-field-image-primary-add-more-add-more-button-stories-image')
      .click();
    cy.get('.field--name-field-stories-image summary')
      .click();
    cy.get('input[data-drupal-selector="edit-field-image-primary-0-subform-field-stories-image-entity-browser-entity-browser-open-modal"]')
      .click();
    cy.get('iframe.entity-browser-modal-iframe')
      .its('0.contentDocument.body')
      .should('not.be.empty')
      .then((body) => {
        cy.wrap(body).as('iframeBody');
        cy.get('@iframeBody')
          .find('.views-field-entity-browser-select input[type="checkbox"]')
          .first()
          .check();
        cy.get('@iframeBody')
          .find('input[value="Select Images"]')
          .click();
      })
    cy.get('iframe.entity-browser-modal-iframe')
      .should('not.exist');
    cy.get('[data-drupal-selector="edit-field-image-primary-0-subform-field-stories-image-current-items-0"]')
      .should('exist');

    cy.get('#edit-field-department-0-target-id')
      .type('Planning and Development (51761)');
    cy.get('#edit-field-core-service-0-target-id')
      .type('Parks (41)');
    cy.get('[data-drupal-selector="edit-revision-log-0-value"]')
      .type('Cypress Path Alias Test')
      .should('have.value', 'Cypress Path Alias Test');
    cy.get('#edit-submit').click();
    cy.location().should((location) => {
      expect(location.pathname).to.eq('/parks/news/example-cypress-news');
    });
  });

  it('Has the correct path alias for Page nodes', function() {
    // Page: /[core-service-title]/[node-title]

    // Create pathAutoAdmin
    cy.createUserWithRole('pathAutoAdmin', 'pathAutoAdminPass', ['administrator'])
      .as('pathAutoAdmin');

    // Login as pathAutoAdmin
    cy.get('@pathAutoAdmin').then(user => cy.loginAs(user));

    // Create a Page node
    cy.visit('/node/add/page');
    cy.get('#edit-title-0-value')
      .type('Example Cypress Page');
    cy.get('#edit-field-core-service-0-target-id')
      .type('Parks (41)');
    cy.get('[data-drupal-selector="edit-revision-log-0-value"]')
      .type('Cypress Path Alias Test')
      .should('have.value', 'Cypress Path Alias Test');
    cy.get('#edit-submit').click();
    cy.location().should((location) => {
      expect(location.pathname).to.eq('/parks/example-cypress-page');
    });
  });

  it('Has the correct path alias for Place nodes', function() {
    // Place: /[core-service-title]/places/[node-title]

    cy.createUserWithRole('pathAutoAdmin', 'pathAutoAdminPass', ['administrator'])
      .as('pathAutoAdmin');

    // Login as pathAutoAdmin
    cy.get('@pathAutoAdmin').then(user => cy.loginAs(user));

    // Create a Place node
    cy.visit('/node/add/place');
    cy.get('#edit-title-0-value')
      .type('Example Cypress Place');
    cy.get('#edit-field-department-0-target-id')
      .type('Planning and Development (51761)');
    cy.get('#edit-field-core-service-0-target-id')
      .type('Parks (41)');

    // Add an image
    cy.get('#field-image-primary-stories-image-add-more')
      .click();
    cy.get('.field--name-field-stories-image summary')
      .click();
    cy.get('input[data-drupal-selector="edit-field-image-primary-0-subform-field-stories-image-entity-browser-entity-browser-open-modal"]')
      .click();
    cy.get('iframe.entity-browser-modal-iframe')
      .its('0.contentDocument.body')
      .should('not.be.empty')
      .then((body) => {
        cy.wrap(body).as('iframeBody');
        cy.get('@iframeBody')
          .find('.views-field-entity-browser-select input[type="checkbox"]')
          .first()
          .check();
        cy.get('@iframeBody')
          .find('input[value="Select Images"]')
          .click();
      })
    cy.get('iframe.entity-browser-modal-iframe')
      .should('not.exist');
    cy.get('[data-drupal-selector="edit-field-image-primary-0-subform-field-stories-image-current-items-0"]')
      .should('exist');


    cy.get('[data-drupal-selector="edit-revision-log-0-value"]')
      .type('Cypress Path Alias Test')
      .should('have.value', 'Cypress Path Alias Test');
    cy.get('#edit-submit').click();
    cy.location().should((location) => {
      expect(location.pathname).to.eq('/parks/places/example-cypress-place');
    });
  });

  it('Has the correct path alias for Project nodes', function() {
    // Project: /projects/[node-title]

    cy.createUserWithRole('pathAutoAdmin', 'pathAutoAdminPass', ['administrator'])
    .as('pathAutoAdmin');

    // Login as pathAutoAdmin
    cy.get('@pathAutoAdmin').then(user => cy.loginAs(user));

    // Create a Project node
    cy.visit('/node/add/project');
    cy.get('#edit-title-0-value')
      .type('Example Cypress Project');
    cy.get('#edit-field-subtitle-0-value')
      .type('Example Cypress Project Subtitle');

    // Add an image
    cy.get('#edit-field-image-primary-add-more-add-more-button-stories-image')
      .click();
    cy.get('.field--name-field-stories-image summary')
      .click();
    cy.get('input[data-drupal-selector="edit-field-image-primary-0-subform-field-stories-image-entity-browser-entity-browser-open-modal"]')
      .click();
    cy.get('iframe.entity-browser-modal-iframe')
      .its('0.contentDocument.body')
      .should('not.be.empty')
      .then((body) => {
        cy.wrap(body).as('iframeBody');
        cy.get('@iframeBody')
          .find('.views-field-entity-browser-select input[type="checkbox"]')
          .first()
          .check();
        cy.get('@iframeBody')
          .find('input[value="Select Images"]')
          .click();
      })
    cy.get('iframe.entity-browser-modal-iframe')
      .should('not.exist');
    cy.get('[data-drupal-selector="edit-field-image-primary-0-subform-field-stories-image-current-items-0"]')
      .should('exist');

    cy.get('#edit-field-department-0-target-id')
      .type('Planning and Development (51761)');
    cy.get('#edit-field-core-service-0-target-id')
      .type('Parks (41)');

    cy.get('#edit-field-project-type')
      .select('Affordable Housing');
    cy.get('#edit-field-project-funding')
      .select('Public Arts');
    cy.get('#edit-field-project-status')
      .select('Complete');

    cy.get('[data-drupal-selector="edit-revision-log-0-value"]')
      .type('Cypress Path Alias Test')
      .should('have.value', 'Cypress Path Alias Test');
    cy.get('#edit-submit').click();
    cy.location().should((location) => {
      expect(location.pathname).to.eq('/projects/example-cypress-project');
    });
  });

  it('Has the correct path alias for Service nodes', function() {
    // Service: /[core-service-title]/service/[node-title]

    cy.createUserWithRole('pathAutoAdmin', 'pathAutoAdminPass', ['administrator'])
    .as('pathAutoAdmin');

    // Login as pathAutoAdmin
    cy.get('@pathAutoAdmin').then(user => cy.loginAs(user));

    // Create a Service node
    cy.visit('/node/add/service');
    cy.get('#edit-title-0-value')
      .type('Example Cypress Service');
    cy.get('#edit-field-subtitle-0-value')
      .type('Example Cypress Service Subtitle');

    // Add an image
    cy.get('.field--name-field-stories-image summary')
      .click();
    cy.get('input[data-drupal-selector="edit-field-image-primary-0-subform-field-stories-image-entity-browser-entity-browser-open-modal"]')
      .click();
    cy.get('iframe.entity-browser-modal-iframe')
      .its('0.contentDocument.body')
      .should('not.be.empty')
      .then((body) => {
        cy.wrap(body).as('iframeBody');
        cy.get('@iframeBody')
          .find('.views-field-entity-browser-select input[type="checkbox"]')
          .first()
          .check();
        cy.get('@iframeBody')
          .find('input[value="Select Images"]')
          .click();
      })
    cy.get('iframe.entity-browser-modal-iframe')
      .should('not.exist');
    cy.get('[data-drupal-selector="edit-field-image-primary-0-subform-field-stories-image-current-items-0"]')
      .should('exist');

    cy.get('#edit-field-department-0-target-id')
      .type('Planning and Development (51761)');
    cy.get('#edit-field-core-service-0-target-id')
      .type('Parks (41)');
    cy.get('#edit-field-division-or-service-unit-0-target-id')
      .type('Parking (34051)');

    // Type into ckeditor field
    cy.get('#edit-field-contact-0-format--2')
      .select('Raw HTML');
    cy.get('#edit-field-contact-0-value')
      .type('Example Cypress Service Contact');
    cy.get('#edit-field-contact-0-value')
      .should('have.value', 'Example Cypress Service Contact');

    cy.get('[data-drupal-selector="edit-revision-log-0-value"]')
      .type('Cypress Path Alias Test')
      .should('have.value', 'Cypress Path Alias Test');
    cy.get('#edit-submit').click();
    cy.location().should((location) => {
      expect(location.pathname).to.eq('/parks/services/example-cypress-service');
    });
  });

  it('Has the correct path alias for Status Alert nodes', function() {
    // status-alerts/[node-title]

    // Create pathAutoAdmin
    cy.createUserWithRole('pathAutoAdmin', 'pathAutoAdminPass', ['administrator'])
      .as('pathAutoAdmin');

    // Login as pathAutoAdmin
    cy.get('@pathAutoAdmin').then(user => cy.loginAs(user));

    // Create a Status Alert node
    cy.visit('/node/add/status_alert');
    cy.get('#edit-title-0-value')
      .type('Example Cypress Status Alert');
    cy.get('#edit-field-subtitle-0-value')
      .type('Example Cypress Status Alert Subtitle');

    cy.get('#edit-field-department-0-target-id')
      .type('Planning and Development (51761)');
    cy.get('#edit-field-core-service-0-target-id')
      .type('Parks (41)');

    cy.get('#edit-unpublish-on-0-value-date')
      .type('2024-12-31');

    cy.get('[data-drupal-selector="edit-revision-log-0-value"]')
      .type('Cypress Path Alias Test')
      .should('have.value', 'Cypress Path Alias Test');
    cy.get('#edit-submit').click();
    cy.location().should((location) => {
      expect(location.pathname).to.eq('/status-alerts/example-cypress-status-alert');
    });
  });

  it('Has the correct path alias for Support Page nodes', function() {
    // Support Page: /[core-service-title]/[service-title]/[node-title]

    // Create pathAutoAdmin
    cy.createUserWithRole('pathAutoAdmin', 'pathAutoAdminPass', ['administrator'])
      .as('pathAutoAdmin');

    // Login as pathAutoAdmin
    cy.get('@pathAutoAdmin').then(user => cy.loginAs(user));

    // Create a Support Page node
    cy.visit('/node/add/support_pages');
    cy.get('#edit-title-0-value')
      .type('Example Cypress Support Page');
    cy.get('#edit-field-subtitle-0-value')
      .type('Example Cypress Support Page Subtitle');

    // Add an image
    cy.get('.field--name-field-stories-image summary')
      .click();
    cy.get('input[data-drupal-selector="edit-field-image-primary-0-subform-field-stories-image-entity-browser-entity-browser-open-modal"]')
      .click();
    cy.get('iframe.entity-browser-modal-iframe')
      .its('0.contentDocument.body')
      .should('not.be.empty')
      .then((body) => {
        cy.wrap(body).as('iframeBody');
        cy.get('@iframeBody')
          .find('.views-field-entity-browser-select input[type="checkbox"]')
          .first()
          .check();
        cy.get('@iframeBody')
          .find('input[value="Select Images"]')
          .click();
      })
    cy.get('iframe.entity-browser-modal-iframe')
      .should('not.exist');
    cy.get('[data-drupal-selector="edit-field-image-primary-0-subform-field-stories-image-current-items-0"]')
      .should('exist');

    cy.get('#edit-field-department-0-target-id')
      .type('Planning and Development (51761)');
    cy.get('#edit-field-core-service-0-target-id')
      .type('Parks (41)');
    cy.get('#edit-field-division-or-service-unit-0-target-id')
      .type('Parking (34051)');
    cy.get('#edit-field-supported-services-0-target-id')
      .type('Public Participation (43876)');

    cy.get('[data-drupal-selector="edit-revision-log-0-value"]')
      .type('Cypress Path Alias Test')
      .should('have.value', 'Cypress Path Alias Test');
    cy.get('#edit-submit').click();
    cy.location().should((location) => {
      expect(location.pathname).to.eq('/parks/services/public-participation/example-cypress-support-page');
    });

  });

  //
  it('Has the correct path alias for Organization Unit nodes', function() {
    // Provide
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

    // Create pathAutoAdmin
    cy.createUserWithRole('pathAutoAdmin', 'pathAutoAdminPass', ['administrator'])
      .as('pathAutoAdmin');

    // Login as pathAutoAdmin
    cy.get('@pathAutoAdmin').then(user => cy.loginAs(user));

    // Loop over the orgUnits, making edits, saving and visiting the page to verify it redirects to the correct alias
    cy.get('@orgUnits').each((orgUnit) => {
      cy.visit('/node/add/organizational_unit');
      cy.get('#edit-title-0-value')
        .type(`Example Cypress Organization ${orgUnit.unitType}`);
      cy.get('#edit-field-organizational-unit-0-target-id')
        .type(orgUnit.unit);
      cy.get('#edit-field-organizational-unit-type')
        .select(orgUnit.unitType);
      cy.get('#edit-moderation-state-0-state')
        .select('Draft');
      cy.get('#edit-revision-log-0-value')
        .type('test');
      cy.get('#edit-submit').click();
      cy.location().should((location) => {
        expect(location.pathname).to.eq(orgUnit.alias);
      });
    });
  });
});
