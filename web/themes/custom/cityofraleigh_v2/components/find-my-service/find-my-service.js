(function ($) {
  $(document).ready(function () {
    $('body').one('DOMSubtreeModified', 'find-my-service .esri-search__form', function() {
      $('find-my-service input')
        .attr('placeholder', 'Your Address')
        .attr('id', 'searchDiv-suggest-menu')
        .attr('name', 'searchDiv-suggest-menu')
        .attr('aria-describedby', 'description');
      $('label.esri-search__label').insertBefore($('find-my-service input'));

      // $('button.esri-search__submit-button').insertAfter($('find-my-service .esri-search__input'));
      //$('find-my-service .esri-search__suggestions-menu').insertAfter($('find-my-service input'));
   
    });

    $('body').one('DOMSubtreeModified', 'find-my-service .esri-search__suggestions-menu', function() {
      if ($('find-my-service .esri-search__form').css('flex-wrap') != 'wrap') {
        setTimeout(function () {
          $('find-my-service .esri-search__suggestions-menu')
          .css('margin-left', $('find-my-service .esri-search__label').outerWidth() + 'px')
          .css('width', $('find-my-service input').outerWidth() + 'px');
        });
      } else {
        $('find-my-service .esri-search__suggestions-menu')
        .css('margin-left', '')
        .css('width', $('find-my-service #searchDiv-suggest-menu').outerWidth() + 'px');
      }


    });

    $(window).on('resize', function() {
      if ($('find-my-service .esri-search__form').css('flex-wrap') != 'wrap') {
        $('find-my-service .esri-search__suggestions-menu')
        .css('margin-left', $('find-my-service .esri-search__label').outerWidth() + 'px')
        .css('width', $('find-my-service #searchDiv-suggest-menu').outerWidth() + 'px');
      } else {
        $('find-my-service .esri-search__suggestions-menu')
        .css('margin-left', '')
        .css('width', $('find-my-service #searchDiv-suggest-menu').outerWidth() + 'px');
      }

    });
    $(window).trigger('resize');
  });
})(jQuery);
