(function ($) {

  $(document).ready(function () {
    let translateLink = $('.c-footer__translate--link');
    let translateSelect = $('.c-footer__translate--select');
    translateLink.on('focus click', function(event) {
      event.preventDefault();
      translateLink.hide();
      translateSelect.show();
    });
    translateSelect.on('change', function() {
      translateLink.show();
      translateSelect.hide();
    });

  });

})(jQuery);
