/**
 * @file
 * JavaScript behaviors for feedback form.
 */

(function ($, Drupal) {

  'use strict';

  // When #state:required is triggered we need to reset the target elements
  // custom validity.
  $('.form-item-helpful input').on('change', function (e) {
    $('.webform-submission-feedback-form .webform-button--draft').click();
  });

})(jQuery, Drupal);
