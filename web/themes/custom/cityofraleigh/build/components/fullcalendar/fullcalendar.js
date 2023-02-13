require=(function e(t,n,r){function s(o,u){if(!n[o]){if(!t[o]){var a=typeof require=="function"&&require;if(!u&&a)return a(o,!0);if(i)return i(o,!0);var f=new Error("Cannot find module '"+o+"'");throw f.code="MODULE_NOT_FOUND",f}var l=n[o]={exports:{}};t[o][0].call(l.exports,function(e){var n=t[o][1][e];return s(n?n:e)},l,l.exports,e,t,n,r)}return n[o].exports}var i=typeof require=="function"&&require;for(var o=0;o<r.length;o++)s(r[o]);return s})({5:[function(require,module,exports){
"use strict";

(function ($) {

  $(document).ready(function () {

    var widget = '[data-atabs]';
    var els = document.querySelectorAll(widget);

    console.log("what is this!!");

    //add attributes fro fullcalendar_view paragraph
    $(".js-drupal-fullcalendar").attr("calendar-view-index", "0");
    $(".js-drupal-fullcalendar").attr("calendar-view-name", "events_embed");

    // Generate all Tab Widget instances
    for (var i = 0; i < els.length; i++) {
      var nTabs = new ARIAtabs(els[i]);
    }
  });
})(jQuery);

},{}]},{},[5]);
