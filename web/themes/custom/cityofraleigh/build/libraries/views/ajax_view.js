require=(function e(t,n,r){function s(o,u){if(!n[o]){if(!t[o]){var a=typeof require=="function"&&require;if(!u&&a)return a(o,!0);if(i)return i(o,!0);var f=new Error("Cannot find module '"+o+"'");throw f.code="MODULE_NOT_FOUND",f}var l=n[o]={exports:{}};t[o][0].call(l.exports,function(e){var n=t[o][1][e];return s(n?n:e)},l,l.exports,e,t,n,r)}return n[o].exports}var i=typeof require=="function"&&require;for(var o=0;o<r.length;o++)s(r[o]);return s})({19:[function(require,module,exports){
'use strict';

/**
 * @file
 * Overrides specific views AJAX functionality.
 */

(function ($, Drupal) {
  /**
   * Extend existing attachPagerAjax method.
   */
  Drupal.views.ajaxView.prototype.attachPagerAjax = function () {
    // Ensure ol's are included in the pager.
    this.$view.find('ol.js-pager__items > li > a, ul.js-pager__items > li > a, th.views-field a, .attachment .views-summary a').each($.proxy(this.attachPagerLinkAjax, this));
  };

  /**
   * Extend existing viewsScrollTop method.
   * We assume if viewsScrollTop has been called, we've probably updated the results.
   */
  var viewsScrollTop = Drupal.AjaxCommands.prototype.viewsScrollTop;
  Drupal.AjaxCommands.prototype.viewsScrollTop = function (ajax, response) {
    viewsScrollTop(ajax, response);
    Drupal.announce('Showing new results.');
  };
})(jQuery, Drupal);

},{}]},{},[19]);
