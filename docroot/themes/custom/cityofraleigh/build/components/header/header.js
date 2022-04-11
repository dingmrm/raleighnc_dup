require=(function e(t,n,r){function s(o,u){if(!n[o]){if(!t[o]){var a=typeof require=="function"&&require;if(!u&&a)return a(o,!0);if(i)return i(o,!0);var f=new Error("Cannot find module '"+o+"'");throw f.code="MODULE_NOT_FOUND",f}var l=n[o]={exports:{}};t[o][0].call(l.exports,function(e){var n=t[o][1][e];return s(n?n:e)},l,l.exports,e,t,n,r)}return n[o].exports}var i=typeof require=="function"&&require;for(var o=0;o<r.length;o++)s(r[o]);return s})({6:[function(require,module,exports){
'use strict';

(function ($) {

  $(document).ready(function () {

    var KEYCODE_ESC = 27;
    var nav_trigger = $('.js-mobile-nav-trigger');

    $(document).keyup(function (e) {
      if (e.keyCode == KEYCODE_ESC && nav_trigger.attr('aria-expanded') == 'true') {
        nav_trigger.click().focus();
      }
    });

    $('#block-secondary > .menu > .menu__item:last-child a').on('focusout', function () {
      setTimeout(function () {
        if ($(':focus').closest('#block-secondary').length <= 0) {
          nav_trigger.focus();
        }
      }, 0);
    });

    nav_trigger.on('click', function (e) {
      if (nav_trigger.attr('aria-expanded') == 'false') {
        nav_trigger.attr('aria-expanded', 'true');
        $('.site__drawer').attr('aria-hidden', 'false');
      } else {
        nav_trigger.attr('aria-expanded', 'false');
        $('.site__drawer').attr('aria-hidden', 'true');
      }
    });

    $('.nav-trigger').on('click', function () {
      $('.nav-trigger').toggleClass('nav-opened');
    });

    setTimeout(function () {
      $('body').removeClass('no-transition');
    }, 500);
  });
})(jQuery);

},{}]},{},[6]);
