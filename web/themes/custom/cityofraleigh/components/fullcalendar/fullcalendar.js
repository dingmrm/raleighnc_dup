(function ($) {

  $(document).ready(function () {

    var widget = '[data-atabs]';
    var els = document.querySelectorAll(widget);

    // Generate all Tab Widget instances
    for (var i = 0; i < els.length; i++) {
      var nTabs = new ARIAtabs(els[i]);
    }
  });

})(jQuery);
