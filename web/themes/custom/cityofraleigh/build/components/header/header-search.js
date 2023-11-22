require=(function e(t,n,r){function s(o,u){if(!n[o]){if(!t[o]){var a=typeof require=="function"&&require;if(!u&&a)return a(o,!0);if(i)return i(o,!0);var f=new Error("Cannot find module '"+o+"'");throw f.code="MODULE_NOT_FOUND",f}var l=n[o]={exports:{}};t[o][0].call(l.exports,function(e){var n=t[o][1][e];return s(n?n:e)},l,l.exports,e,t,n,r)}return n[o].exports}var i=typeof require=="function"&&require;for(var o=0;o<r.length;o++)s(r[o]);return s})({6:[function(require,module,exports){
'use strict';

(function ($) {
  $(document).ready(function () {
    var $search_button = $('.js-header-search-button');

    function handleKeyPress(event) {
      var $target = $(event.target);
      switch (event.originalEvent.key) {
        case 'Escape':
          // This does not work when hitting escape from Cludo's search input as Cludo's search script seems to block propogation of this event.
          hide();
          $('.js-header-search-button').focus();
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
      $search_button.attr('aria-expanded', 'false').attr('aria-label', 'Open search');

      $('.c-header__search-container').attr('aria-expanded', 'false').hide();

      $(document).off('keydown', handleKeyPress);
    }

    function show() {
      $('.site').removeClass('search-hidden');
      $search_button.attr('aria-expanded', 'true').attr('aria-label', 'Close search');

      $('.c-header__search-container').attr('aria-expanded', 'true').show();

      $(document).on('keydown', handleKeyPress);
    }

    $search_button.on('click', handleToggleClick);
    // $search_button.on('blur', handleToggleBlur);
    $('#c-translation__button').on('focus', function () {
      hide();
    });
    $('#block-cityofraleigh-main-menu .menu__link').last().on('focus', function () {
      hide();
    });

    hide();
  });
})(jQuery);

},{}]},{},[6]);
