require=(function e(t,n,r){function s(o,u){if(!n[o]){if(!t[o]){var a=typeof require=="function"&&require;if(!u&&a)return a(o,!0);if(i)return i(o,!0);var f=new Error("Cannot find module '"+o+"'");throw f.code="MODULE_NOT_FOUND",f}var l=n[o]={exports:{}};t[o][0].call(l.exports,function(e){var n=t[o][1][e];return s(n?n:e)},l,l.exports,e,t,n,r)}return n[o].exports}var i=typeof require=="function"&&require;for(var o=0;o<r.length;o++)s(r[o]);return s})({10:[function(require,module,exports){
'use strict';

(function ($) {
  $(document).ready(function () {
    $('.c-slideshow').each(function () {
      var _this = $(this);
      $(_this).append("<div class='c-slideshow__nav'></div>");
      $(this).find('.field--name-field-media-slideshow').slick({
        accessibility: true,
        dots: true,
        dotsClass: "c-slideshow__nav-links",
        infinite: true,
        speed: 600,
        fade: true,
        slidesToShow: 1,
        prevArrow: '<button class="c-slideshow__button c-slideshow__button--prev"><div class="visually-hidden">Previous slide</div><svg viewBox="0 0 30 30" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="M14.414 15l4.293-4.293a1 1 0 1 0-1.414-1.414l-5 5a1 1 0 0 0 0 1.414l5 5a1 1 0 0 0 1.414-1.414L14.414 15z"/></svg></button>',
        nextArrow: '<button class="c-slideshow__button c-slideshow__button--next"><div class="visually-hidden">Next slide</div><svg viewBox="0 0 30 30" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="M16.586 15l-4.293-4.293a1 1 0 1 1 1.414-1.414l5 5a1 1 0 0 1 0 1.414l-5 5a1 1 0 0 1-1.414-1.414L16.586 15z"/></svg></button>',
        appendArrows: $(_this).hasClass('no-append') ? '' : $('.c-slideshow__nav', _this),
        appendDots: $(_this).hasClass('no-append') ? '' : $('.c-slideshow__nav', _this)
      });

      $(_this).find('.field--name-field-media-slideshow').show();
    });

    $('.paragraph--type--video-gallery').each(function () {
      var galleryId = $(this).attr('id');
      var slideShowFor = '#' + galleryId + ' .c-slideshow__for';
      var slideShowNav = '#' + galleryId + ' .c-slideshow__nav';

      $(slideShowFor).slick({
        accessibility: true,
        arrows: false,
        asNavFor: slideShowNav,
        fade: true,
        infinite: true,
        speed: 600
      });

      $(slideShowNav).slick({
        accessibility: true,
        asNavFor: slideShowFor,
        centerMode: true,
        focusOnSelect: true,
        infinite: true,
        slidesToShow: 3,
        slidesToScroll: 3,
        speed: 600,
        prevArrow: '<button class="c-slideshow__button c-slideshow__button--prev"><div class="visually-hidden">Previous slide</div><svg viewBox="0 0 30 30" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="M14.414 15l4.293-4.293a1 1 0 1 0-1.414-1.414l-5 5a1 1 0 0 0 0 1.414l5 5a1 1 0 0 0 1.414-1.414L14.414 15z"/></svg></button>',
        nextArrow: '<button class="c-slideshow__button c-slideshow__button--next"><div class="visually-hidden">Next slide</div><svg viewBox="0 0 30 30" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="M16.586 15l-4.293-4.293a1 1 0 1 1 1.414-1.414l5 5a1 1 0 0 1 0 1.414l-5 5a1 1 0 0 1-1.414-1.414L16.586 15z"/></svg></button>',
        responsive: [{
          breakpoint: 992,
          settings: {
            centerMode: true,
            slidesToShow: 2,
            slidesToScroll: 2
          }
        }, {
          breakpoint: 480,
          settings: {
            centerMode: true,
            slidesToShow: 1,
            slidesToScroll: 1
          }
        }]
      });
    });
  });
})(jQuery);

},{}]},{},[10]);
