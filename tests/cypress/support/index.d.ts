// load type definitions that come with Cypress module
// and then add our new commands to the "cy" object
/// <reference types="cypress" />
declare namespace Cypress {
  interface Chainable {
    /**
     * Types on CKeditor fields.
     * @param HTML
     */
    typeCkeditor(html:string): Chainable<any>
  }
}