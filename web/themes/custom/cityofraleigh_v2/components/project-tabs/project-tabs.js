//
// Based on https://github.com/scottaohara/a11y_tab_widget
//
var widget = '[data-atabs]';
var els = document.querySelectorAll(widget);

// Generate all Tab Widget instances
for (var i = 0; i < els.length; i++) {
  var nTabs = new ARIAtabs(els[i]);
}
