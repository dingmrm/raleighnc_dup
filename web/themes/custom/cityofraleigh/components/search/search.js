(function ($) {
  $(document).ready(function () {
    var $search_button = $('.c-search-form__button');

    function handleKeyPress(event) {
      const $target = $(event.target);
      switch (event.originalEvent.key) {
        case 'Escape':
          // This does not work when hitting escape from Cludo's search input as Cludo's search script seems to block propogation of this event.
          hide();
          $('.c-search-form__button').focus();
          break;

        default:
          break;
      }
    }

    function handleToggleClick(event) {
      if ($search_button.attr('aria-expanded') == 'false') {
        show();
      } else {
        hide();
      }
    }

    function hide() {
      $('.site').addClass('search-hidden');
      $search_button
        .attr('aria-expanded', 'false')
        .attr('aria-label', 'Open search');

      $('.c-search-form__container')
        .attr('aria-expanded', 'false')
        .hide()

      $(document).off('keydown', handleKeyPress);
    }

    function show() {
      $('.site').removeClass('search-hidden');
      $search_button
        .attr('aria-expanded', 'true')
        .attr('aria-label', 'Close search');

      $('.c-search-form__container')
        .attr('aria-expanded', 'true')
        .show()

      $(document).on('keydown', handleKeyPress);
    }

    $search_button.on('click', handleToggleClick);
    // $search_button.on('blur', handleToggleBlur);
    $('#c-translation__button').on('focus', function () {
      hide();
    });
    $('#block-cityofraleigh-main-menu .menu__link').last().on('focus', function () {
      hide();
    })

    hide();
  });
})(jQuery);
