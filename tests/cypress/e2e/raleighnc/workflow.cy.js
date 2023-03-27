/// <reference types="cypress" />
import YAML from 'yaml';

context('Workflows', () => {
  beforeEach(() => {
    const users = Cypress.env('users');
    cy.wrap(users).as('users');
    cy.fixture('createPermissions.yml').then(YAML.parse).as('create_permissions');
    cy.fixture('workflowPermissions.yml').then(YAML.parse).as('workflow_permissions');
    cy.fixture('workflows.yml').then(YAML.parse).as('workflows');
    cy.fixture('workflowTransitions.yml').then(YAML.parse).as('workflow_transitions');
    cy.fixture('workflowStates.yml').then(YAML.parse).as('workflow_states');
  });

  it('Has defined workflows', function() {
    cy.loginAs(this.users.admin);
    cy.get('@workflows').each((workflow) => {
      cy.visit(`admin/config/workflow/workflows/manage/${workflow}`);
    })
  });

  it('Has correct workflow transitions', function () {
    const workflowTranstions = this.workflow_transition;
    cy.loginAs(this.users.admin);

    cy.get('@workflows').each((workflow) => {
      cy.get('@workflow_transitions').then((workflowTransitions) => {
        Object.keys(workflowTransitions).forEach((transition) => {
          cy.visit(
            `admin/config/workflow/workflows/manage/${workflow}/transition/${transition}`
          );

          cy.get('#edit-from--wrapper input[type="checkbox"]').each(
            (checkbox) => {
              const value = checkbox.val();
              if (workflowTransitions[transition].from.indexOf(value) >= 0) {
                expect(checkbox).to.be['checked'];
              } else {
                expect(checkbox).not.to.be['checked'];
              }
            }
          );

          cy.get('#edit-to--wrapper input[checked="checked"]').should(
            'have.value',
            workflowTransitions[transition].to
          );
        });
      });
    });
  });


  it('Has correct workflow user permissions', function() {
    const workflowPermissions = this.workflow_permissions;

    cy.loginAs(this.users.admin);

    for (const [role, workflows] of Object.entries(workflowPermissions)) {
      cy.visit(`admin/people/permissions/${role}`);

      for (const [workflow, transitions] of Object.entries(workflows)) {
        for (const [transition, value] of Object.entries(transitions)) {
          cy.get(`input[name="${role}[use ${workflow} transition ${transition}]"]`).should((checkbox) => {
            if (value === 1) {
              expect(checkbox).to.be['checked'];
            } else {
              expect(checkbox).not.to.be['checked'];
            }
          });
        }
      }
    }
  });

  it('Content Types have the correct workflow', function() {
    const contentTypeWorkflows = cy.fixture('contentTypeWorkflows.yml');
    cy.fixture('contentTypeWorkflows.yml').then((contentTypeWorkflows) => {
      cy.loginAs(this.users.admin);
      for (const [contentType, workflow] of Object.entries(YAML.parse(contentTypeWorkflows))) {
        cy.log(`${contentType} SHOULD have the ${workflow} workflow.`);
        cy.visit(`admin/config/workflow/workflows/manage/${workflow}/type/node`);
        cy.get(`input[name="bundles[${contentType}]"]`).should('be.checked');
      }
    })
  });

  it('Has correct content type create permissions', function() {
    const createPermissions = this.create_permissions;

    for (const [role, contentTypes] of Object.entries(createPermissions)) {
      cy.loginAs(this.users[role]);

      for (const [contentType, hasPermission] of Object.entries(contentTypes)) {
        cy.visit(`node/add/${contentType}`, {failOnStatusCode: false});
        cy.log(`${role} SHOULD ${hasPermission ? '' : 'NOT '} be able to create ${contentType}`);

        if (hasPermission) {
          cy.get('#block-cityofraleigh-admin-content').should(
            'not.contain',
            'You are not authorized to access this page.'
          );
        } else {
          cy.get('#block-cityofraleigh-admin-content').should(
            'contain',
            'You are not authorized to access this page.'
          );
        }
      }
    }
  });
});
