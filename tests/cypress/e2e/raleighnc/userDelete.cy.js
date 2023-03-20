/// <reference types="cypress" />

context('User Delete', () => {
  beforeEach(() => {
    const users = Cypress.env('users');
    cy.wrap(users).as('users');

    // Clean up the authors created in any previous test runs.
    cy.drush('user:cancel', ['authorA'], { 'delete-content': true})
      .its('output')
      .should('match', /(\[notice\] Deleted user|\[warning\] Unable to load user)/gm)
    cy.drush('user:cancel', ['authorB'], { 'delete-content': true})
      .its('output')
      .should('match', /(\[notice\] Deleted user|\[warning\] Unable to load user)/gm)
  });

  it('Reassigns content authored by deleted users', function () {

    // Create authorA
    cy.createUserWithRole('authorA', 'authorApass', ['author', 'content_administrator'])
      .as('authorA');

    // Create authorB
    cy.createUserWithRole('authorB', 'authorBpass', ['author', 'content_administrator'])
      .as('authorB');

    // Login as authorA
    cy.get('@authorA').then(user => cy.loginAs(user));

    // Create Alert
    cy.visit('/node/add/alert');
    cy.get('[data-drupal-selector="edit-title-0-value"]')
      .type('Test Alert')
      .should('have.value', 'Test Alert');
    cy.get('[data-drupal-selector="edit-field-alert-type"]')
      .select('Announcement')
      .should('have.value', '11');
    cy.get('[data-drupal-selector="edit-field-department-0-target-id"]')
      .type('"Parks, Recreation and Cultural Resources (33921)"')
      .should('have.value', '"Parks, Recreation and Cultural Resources (33921)"');
    cy.get('[data-drupal-selector="edit-revision-log-0-value"]')
      .type('Initial Draft')
      .should('have.value', 'Initial Draft');
    cy.get('#edit-submit').click();
    cy.get('.c-page-header__title').contains('Test Alert');
    // Store the NID
    cy.get('#block-cityofraleigh-content > article')
      .invoke('attr', 'data-history-node-id')
      .as('nid')

    cy.get('@nid').then(nid => {
      // Make a revision
      cy.visit(`/node/${nid}/edit`);
      cy.get('[data-drupal-selector="edit-title-0-value"]')
        .should('have.value', 'Test Alert');
      cy.get('[data-drupal-selector="edit-revision-log-0-value"]')
        .type('Publish')
        .should('have.value', 'Publish');
      // Publish it
      cy.get('[data-drupal-selector="edit-moderation-state-0-state"]')
        .select('published')
        .should('have.value', 'published');
      cy.get('#edit-submit').click();

      // Login as authorB
      cy.drupalLogout();
      cy.get('@authorB').then(user => cy.loginAs(user));

      // Make a new draft as authorB
      cy.visit(`/node/${nid}/edit`);
      cy.get('[data-drupal-selector="edit-title-0-value"]')
        .should('have.value', 'Test Alert');
      cy.get('[data-drupal-selector="edit-revision-log-0-value"]')
        .type('Draft')
        .should('have.value', 'Draft');
      cy.get('[data-drupal-selector="edit-moderation-state-0-state"]')
        .select('draft')
        .should('have.value', 'draft');
      cy.get('#edit-submit').click();

      // Publish authorB's revision
      cy.visit(`/node/${nid}/edit`);
      cy.get('[data-drupal-selector="edit-title-0-value"]')
        .should('have.value', 'Test Alert');
      cy.get('[data-drupal-selector="edit-revision-log-0-value"]')
        .type('Published by B')
        .should('have.value', 'Published by B');
      cy.get('[data-drupal-selector="edit-moderation-state-0-state"]')
        .select('published')
        .should('have.value', 'published');
      cy.get('#edit-submit').click();

      //
      // Delete authorA
      //

      // Login as Admin
      cy.drupalLogout();
      cy.loginAs(this.users.admin);
      // Ensure content is reassigned
      cy.visit(`/node/${nid}/revisions`);
      cy.screenshot('revisions-before-user-delete');
      // Visit users
      cy.visit(`/admin/people`);
      // Click authorA
      cy.get('td').contains('authorA').closest('tr').find('.dropbutton > .edit > a').click();
      // Click Cancel Account
      cy.get('#edit-delete').click();
      // Select "Reassign to Anonymous"
      cy.get('[data-drupal-selector="edit-user-cancel-method-user-cancel-reassign"]').click();
      cy.get('#edit-submit').click();
      cy.get('.messages__item').contains('authorA has been deleted');

      // Ensure content is reassigned
      cy.visit(`/node/${nid}/revisions`);
      cy.screenshot('revisions-after-user-delete');
      // Verify the revision by authorB is still published
      cy.get('tr.revision-current').contains('authorB');
    });

  });
});
