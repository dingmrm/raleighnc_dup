require=(function e(t,n,r){function s(o,u){if(!n[o]){if(!t[o]){var a=typeof require=="function"&&require;if(!u&&a)return a(o,!0);if(i)return i(o,!0);var f=new Error("Cannot find module '"+o+"'");throw f.code="MODULE_NOT_FOUND",f}var l=n[o]={exports:{}};t[o][0].call(l.exports,function(e){var n=t[o][1][e];return s(n?n:e)},l,l.exports,e,t,n,r)}return n[o].exports}var i=typeof require=="function"&&require;for(var o=0;o<r.length;o++)s(r[o]);return s})({5:[function(require,module,exports){
"use strict";

(function ($) {

  $(document).ready(function () {

    var widget = '[data-atabs]';
    var els = document.querySelectorAll(widget);

    // Generate all Tab Widget instances
    for (var i = 0; i < els.length; i++) {
      var nTabs = new ARIAtabs(els[i]);
    }

    //add attributes fro fullcalendar_view paragraph
    $(".js-drupal-fullcalendar").attr("calendar-view-index", "0");
    $(".js-drupal-fullcalendar").attr("calendar-view-name", "events_embed");

    // setInterval function from fullcalendar_view.js uses ajax workaround.
    // document.ready event does not work with BigPipe.
    // The workaround is to check the document state
    // every 100 milliseconds until it is completed.
    // @see https://www.drupal.org/project/drupal/issues/2794099#comment-13274828
    var checkReadyState = setInterval(function () {
      if (document.readyState === "complete" && $('.js-drupal-fullcalendar').length > 0) {
        // Get all elements with the fc-time class
        var timeElements = document.querySelectorAll('.fc-time');
        // For each fc-time class look at the inner text and remove the :00 from the end if it exists.
        timeElements.forEach(function (timeElement) {
          var time = timeElement.innerText;
          if (time.indexOf(":00") > -1) {
            timeElement.innerText = time.replace(":00", "");
          }

          // Replace text am with a.m. and pm with p.m. in the fc-time class.
          var time = timeElement.innerText;
          if (time.indexOf("am") > -1) {
            timeElement.innerText = time.replace("am", "a.m.");
          }
          if (time.indexOf("pm") > -1) {
            timeElement.innerText = time.replace("pm", "p.m.");
          }
        });
      }
    }, 100);
  });
})(jQuery);

},{}]},{},[5]);
