// COR-202: This prevents autocomplete pop-ups from covering datepicker calendars
(function ($, Drupal) {
  'use strict';

  Drupal.behaviors.datePickerFix = {
    attach: function (context) {
      $('.bef-datepicker, .datepicker', context).attr('autocomplete', 'off');
      $('.bef-datepicker, .ui-datepicker').addClass('notranslate');
    }
  };

})(jQuery, Drupal);
