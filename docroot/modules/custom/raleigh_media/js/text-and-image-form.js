/**
 * @file
 * City of Raleigh - Text and Image paragraph form behaviors.
 */

(function ($, Drupal) {

  'use strict';

  /**
   * Disables certain options on an element.
   *
   * @param {jQuery Element} $element
   *   The jQuery element of the input or select.
   * @param {string|array} options
   *   The option values to enable or disable.
   * @param {boolean} disabled
   *   TRUE to disable the option, FALSE to enable.
   */
  function setDisabled($element, options, disabled) {
    const optionsToDisable = [].concat(options);
    optionsToDisable.forEach(option => {
      $element.find(`[value="${option}"]`).attr('disabled', !!disabled);
    });

    if (!!disabled && optionsToDisable.indexOf($element[0].value) >= 0) {
      $element[0].value = 'start';
    }
  }

  /**
   * Dynamically sets the available alignment options based on the selected aspect ratio.
   */
  Drupal.behaviors.constrainAlignmentOptions = {
    attach: function (context) {
      $('.js-form-wrapper.field--name-field-aspect-ratio select', context).on('change', function (event) {
        const subform = $(this).closest('.paragraphs-subform');
        const alignmentElement = $('.js-form-wrapper.field--name-field-stories-alignment select', subform);
        // Disable center and _none if the aspect ratio is 1:1, enable otherwise.
        setDisabled(alignmentElement, ['center', '_none'], this.value === '1_1');
      })
    }
  };

} (jQuery, Drupal));
