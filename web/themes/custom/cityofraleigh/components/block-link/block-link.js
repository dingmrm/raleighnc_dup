// Handles full article teasers that should link.
(function ($) {
  $('body').on('click.blockLink', '.js--block-link', function() {
    var href = $(this).attr('data-href');
    if (href) {
      window.location.href = href;
    }
  });
  $('.c-service-teaser__core-service').hover(
    function() {
      $(this).prev().find('a').css('text-decoration', 'none');
    },
    function() {
      $(this).prev().find('a').removeAttr('style');
    }
  );
})(jQuery);
