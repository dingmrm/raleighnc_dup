(function ($) {

  $(document).ready(function () {

    const KEYCODE_ESC = 27;
    const nav_trigger = $('.js-mobile-nav-trigger');

    $(document).keyup(function(e) {
      if (e.keyCode == KEYCODE_ESC && nav_trigger.attr('aria-expanded') == 'true') {
        nav_trigger.click().focus();
      }
    });

    $('#block-secondary > .menu > .menu__item:last-child a').on('focusout', function() {
      setTimeout(function () {
        if ($(':focus').closest('#block-secondary').length <= 0) {
          nav_trigger.focus();
        }
      }, 0);
    });

    nav_trigger.on('click', e => {
      if (nav_trigger.attr('aria-expanded') == 'false') {
        nav_trigger.attr('aria-expanded', 'true');
        $('.site__drawer').attr('aria-hidden', 'false');
      } else {
        nav_trigger.attr('aria-expanded', 'false');
        $('.site__drawer').attr('aria-hidden', 'true');
      }
    });

    $('.nav-trigger').on('click', function() {
      $('.nav-trigger').toggleClass('nav-opened');
    });

    setTimeout(function(){
      $('body').removeClass('no-transition');
    }, 500);

  });

})(jQuery);
