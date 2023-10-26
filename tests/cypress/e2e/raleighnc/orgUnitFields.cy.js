describe('Organizational Unit Fields', () => {
  // Check for the existence of the contentAuthor, and delete it, thereby
  // removing any of its old content.
  beforeEach(() => {
    const users = Cypress.env('users');
    cy.wrap(users).as('users');
  });

  it('Has the correct Organization fields on general nodes', function() {
    cy.loginAs(this.users.admin);

    cy.wrap([
      {
        machineName: 'alert',
        requiredDepartment: true,
        requiredCoreService: true,
      },
      {
        machineName: 'alert_update',
        requiredDepartment: true,
        requiredCoreService: true,
      },
      {
        machineName: 'blog_post',
        requiredDepartment: false,
        requiredCoreService: true,
      },
      {
        machineName: 'directory_entry',
        requiredDepartment: true,
        requiredCoreService: true,
      },
      {
        machineName: 'event',
        requiredDepartment: true,
        requiredCoreService: true,
      },
      {
        machineName: 'event_series',
        requiredDepartment: true,
        requiredCoreService: true,
      },
      {
        machineName: 'news',
        requiredDepartment: true,
        requiredCoreService: true,
      },
      {
        machineName: 'page',
        requiredDepartment: false,
        requiredCoreService: true,
      },
      {
        machineName: 'place',
        requiredDepartment: true,
        requiredCoreService: true,
      },
      {
        machineName: 'project',
        requiredDepartment: true,
        requiredCoreService: true,
      },
      {
        machineName: 'service',
        requiredDepartment: true,
        requiredCoreService: true,
      },
      {
        machineName: 'support_pages',
        requiredDepartment: true,
        requiredCoreService: true,
      },
      {
        machineName: 'status_alert',
        requiredDepartment: true,
        requiredCoreService: true,
      }
    ]).as('bundles');

    // Loop over the bundles and check that the three fields are multi-value autocomplete fields.
    cy.get('@bundles').each((bundle) => {
      cy.visit(`/node/add/${bundle.machineName}`);

      cy.get('#edit-group-organization > summary')
        .contains('Organization');

      // Department
      cy.get('#field-department-values.field-multiple-table').should('exist');
      if (bundle.requiredDepartment) {
        cy.get('#edit-field-department-0-target-id.form-autocomplete')
          .should('have.attr', 'required');
      } else {
        cy.get('#edit-field-department-0-target-id.form-autocomplete')
          .should('exist');
      }
      cy.get('#field-department-values > thead > tr > .field-label > .form-item__label')
        .contains('Department');

      // Division or Service Unit
      cy.get('#field-division-or-service-unit-values.field-multiple-table').should('exist');
      cy.get('#edit-field-division-or-service-unit-0-target-id.form-autocomplete').should('exist');
      cy.get('#field-division-or-service-unit-values > thead > tr > .field-label > .form-item__label')
        .contains('Division or Service Unit');

      // Core Service
      cy.get('#field-core-service-values.field-multiple-table').should('exist');
      if (bundle.requiredCoreService) {
        cy.get('#edit-field-core-service-0-target-id.form-autocomplete')
          .should('have.attr', 'required');
      } else {
        cy.get('#edit-field-core-service-0-target-id.form-autocomplete')
          .should('exist');
      }
      cy.get('#field-core-service-values > thead > tr > .field-label > .form-item__label')
        .contains('Core Service');
    });
  });

  it('Has the correct Organization fields set for core service', function() {
    cy.loginAs(this.users.admin);

    cy.wrap([
      'service_core',
    ]).as('bundles');

    // Loop over the bundles and check that the three fields are multi-value autocomplete fields.
    cy.get('@bundles').each((bundle) => {
      cy.visit(`/node/add/${bundle}`);

    cy.get('#edit-group-organization > summary')
      .contains('Organization');

    // Department
    cy.get('#field-department-values.field-multiple-table').should('exist');
    cy.get('#edit-field-department-0-target-id.form-autocomplete')
      .should('have.attr', 'required');
    cy.get('#field-department-values > thead > tr > .field-label > .form-item__label')
      .contains('Department');

    // Division or Service Unit
    cy.get('#field-division-or-service-unit-values.field-multiple-table').should('exist');
    cy.get('#edit-field-division-or-service-unit-0-target-id.form-autocomplete').should('exist');
    cy.get('#field-division-or-service-unit-values > thead > tr > .field-label > .form-item__label')
      .contains('Division or Service Unit');
    });
  });

  it('Has the correct Organization fields set for organizational units', function() {
    cy.loginAs(this.users.admin);

    cy.wrap([
      'organizational_unit',
    ]).as('bundles');

    // Loop over the bundles and check that the three fields are multi-value autocomplete fields.
    cy.get('@bundles').each((bundle) => {
      cy.visit(`/node/add/${bundle}`);

      cy.get('#edit-group-organization > summary')
        .contains('Organization');

      // Department
      cy.get('#field-organizational-unit-values.field-multiple-table').should('exist');
      cy.get('#edit-field-organizational-unit-0-target-id.form-autocomplete')
        .should('not.have.attr', 'required');
      cy.get('#field-organizational-unit-values > thead > tr > .field-label > .form-item__label')
        .contains('Department');

      // Organization Unit Type
      cy.get('label[for="edit-field-organizational-unit-type"]')
        .contains('Organizational Unit Type');
      cy.get('select#edit-field-organizational-unit-type')
        .should('exist');
    });
  });
});
