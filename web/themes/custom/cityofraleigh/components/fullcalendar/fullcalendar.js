(function ($) {

  $(document).ready(function () {

    var widget = '[data-atabs]';
    var els = document.querySelectorAll(widget);

    //add attributes fro fullcalendar_view paragraph
    $(".js-drupal-fullcalendar").attr("calendar-view-index", "0");
    $(".js-drupal-fullcalendar").attr("calendar-view-name", "events_embed");
    
    // Generate all Tab Widget instances
    for (var i = 0; i < els.length; i++) {
      var nTabs = new ARIAtabs(els[i]);
    }
  });

})(jQuery);
