require=(function e(t,n,r){function s(o,u){if(!n[o]){if(!t[o]){var a=typeof require=="function"&&require;if(!u&&a)return a(o,!0);if(i)return i(o,!0);var f=new Error("Cannot find module '"+o+"'");throw f.code="MODULE_NOT_FOUND",f}var l=n[o]={exports:{}};t[o][0].call(l.exports,function(e){var n=t[o][1][e];return s(n?n:e)},l,l.exports,e,t,n,r)}return n[o].exports}var i=typeof require=="function"&&require;for(var o=0;o<r.length;o++)s(r[o]);return s})({13:[function(require,module,exports){
'use strict';

(function (arr) {
  arr.forEach(function (item) {
    if (item.hasOwnProperty('prepend')) {
      return;
    }
    Object.defineProperty(item, 'prepend', {
      configurable: true,
      enumerable: true,
      writable: true,
      value: function prepend() {
        var argArr = Array.prototype.slice.call(arguments),
            docFrag = document.createDocumentFragment();

        argArr.forEach(function (argItem) {
          var isNode = argItem instanceof Node;
          docFrag.appendChild(isNode ? argItem : document.createTextNode(String(argItem)));
        });

        this.insertBefore(docFrag, this.firstChild);
      }
    });
  });
})([Element.prototype, Document.prototype, DocumentFragment.prototype]);
(function ($) {

  $(document).ready(function () {

    window.onload = function () {
      jQuery("#document-window-launcher").click(function () {
        window.open("http://ptletctstapplv1/search.php");
        window.addEventListener("message", handleMessageFromChild, false);
      });
    };

    function handleMessageFromChild(event) {
      jQuery(".cor-spdf-documentLocation").val(event.data['url']);
      jQuery(".cor-spdf-documentName").val(event.data['name']);
    }
    window.onload = function () {
      var a = new RegExp('https:\/\/cityofraleigh0drupal.blob.core.usgovcloudapi.net');

      jQuery('a').each(function () {

        if (a.test(this.href)) {
          jQuery(this).click(function (event) {
            event.preventDefault();
            event.stopPropagation();
            window.open(this.href, '_blank');
          });
        }
      });
    };

    $('.page-content iframe[src*="youtube.com"]').filter(function () {
      return $(this).parents('.video-embed-field-responsive-video').length < 1;
    }).each(function () {
      $(this).wrap('<div class="video-embed-field-responsive-video"></div>');
    });

    $('.page-content table').not('.js-drupal-fullcalendar table').addClass('tablesaw').attr('data-tablesaw-minimap', '').attr('data-tablesaw-mode-switch', '').attr('data-tablesaw-mode', 'swipe').each(function () {
      var thead = $(this).find('thead');
      if (thead.length > 0 && thead.find('th').length === 0) {
        var trElement = thead.find('tr');
        trElement.each(function () {
          $(this).find('td').each(function () {
            var thElement = document.createElement('th');
            thElement.innerHTML = this.innerHTML;
            $(trElement).append(thElement);
            this.remove();
          });
        });
      }
      if (thead.length === 0) {
        var _trElement = document.createElement('tr');
        var _thead = document.createElement('thead');
        var firstTr = $(this).find('tr:first');
        firstTr.find('td').each(function () {
          var thElement = document.createElement('th');
          thElement.innerHTML = this.innerHTML;
          _trElement.appendChild(thElement);
        });
        _thead.prepend(_trElement);
        $(this).prepend(_thead);
        firstTr.remove();
      }
    });
    Tablesaw.init($('.page-content table').not('.js-drupal-fullcalendar table'));

    function tablesawChangeMode(selector, mode, minimap) {
      var switcher = $(selector).parent().find('.tablesaw-modeswitch');
      switcher.find('select option').attr('selected', false);
      switcher.find('select option[value=' + mode + ']').attr('selected', true);
      switcher.find('select').trigger('change');

      $(selector).attr('data-tablesaw-mode', mode);
      if (minimap) $(selector).attr('data-tablesaw-minimap', '');
    }

    $(window).on('resize', function () {
      var width = $(document).width();
      $(".tablesaw").each(function () {
        var selector = '#' + $(this).attr('id');

        if (width >= 650) {
          tablesawChangeMode(selector, "swipe", true);
        } else if (width < 650) {
          tablesawChangeMode(selector, "stack", false);
        };
      });
    });

    $(window).on('scroll', function () {
      var scrollPos = $(window).scrollTop();
      if (scrollPos > 1250) {
        $('#scroll-to-top').fadeIn();
      } else {
        $('#scroll-to-top').fadeOut();
      }
    });

    $('#scroll-to-top').click(function () {
      $('html, body').animate({ scrollTop: '0px' }, 800);
    });

    $('.atcb-link').attr('tabindex', '0');

    $(window).trigger('resize');

    var image = $('.news-wrapper').find('img').attr('src');
    $('.c-featured__image').css('background-image', 'url(' + image + ')');
  });
})(jQuery);

window.onload = function () {
  console.log("onload1");
  if (jQuery(".eventsPageView").length > 0) {
    var today = new Date();
    var dd = String(today.getDate()).padStart(2, '0');
    var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
    var yyyy = today.getFullYear();

    today = yyyy + '-' + mm + '-' + dd;

    jQuery("#edit-start").val(today);
    console.log("onload2");
  }
};

},{}]},{},[13]);
