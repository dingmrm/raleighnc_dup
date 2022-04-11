require=(function e(t,n,r){function s(o,u){if(!n[o]){if(!t[o]){var a=typeof require=="function"&&require;if(!u&&a)return a(o,!0);if(i)return i(o,!0);var f=new Error("Cannot find module '"+o+"'");throw f.code="MODULE_NOT_FOUND",f}var l=n[o]={exports:{}};t[o][0].call(l.exports,function(e){var n=t[o][1][e];return s(n?n:e)},l,l.exports,e,t,n,r)}return n[o].exports}var i=typeof require=="function"&&require;for(var o=0;o<r.length;o++)s(r[o]);return s})({8:[function(require,module,exports){
'use strict';

(function ($) {
  // These search results get refreshed from cludo so we need to
  // re-insert the archive link if it does't exist.
  setInterval(function () {

    if ($('#cludo-search__sidebar').length >= 1 && $('#wayback-link').length <= 0) {
      var archiveCTA = $('\n      <div class="c-search-page__section">\n        <div id="wayback-link" class="o-layout-inset--tight t-sky  c-archive-cta">\n          <h2 class="c-section-header__heading cor-search-tools-header">Explore Our Archive</h2>\n          <p>\n          <a href=\'https://wayback.archive-it.org/2870/*/https:/www.raleighnc.gov/\'>View our site by past weeks</a>\n          </p>\n        </div>\n      </div>\n      ');
      $('#cludo-search__sidebar').append(archiveCTA);
    }
  }, 1000);
})(jQuery);

},{}]},{},[8]);
