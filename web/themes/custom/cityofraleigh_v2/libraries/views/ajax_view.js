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
    this.$view
      .find(
        'ol.js-pager__items > li > a, ul.js-pager__items > li > a, th.views-field a, .attachment .views-summary a',
      )
      .each($.proxy(this.attachPagerLinkAjax, this));
  };

  /**
   * Extend existing viewsScrollTop method.
   * We assume if viewsScrollTop has been called, we've probably updated the results.
   */
  const viewsScrollTop = Drupal.AjaxCommands.prototype.viewsScrollTop;
  Drupal.AjaxCommands.prototype.viewsScrollTop = function (ajax, response) {
    viewsScrollTop(ajax, response);
    Drupal.announce('Showing new results.')
  };
})(jQuery, Drupal);
