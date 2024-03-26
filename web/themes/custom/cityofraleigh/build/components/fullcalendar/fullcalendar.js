require=(function e(t,n,r){function s(o,u){if(!n[o]){if(!t[o]){var a=typeof require=="function"&&require;if(!u&&a)return a(o,!0);if(i)return i(o,!0);var f=new Error("Cannot find module '"+o+"'");throw f.code="MODULE_NOT_FOUND",f}var l=n[o]={exports:{}};t[o][0].call(l.exports,function(e){var n=t[o][1][e];return s(n?n:e)},l,l.exports,e,t,n,r)}return n[o].exports}var i=typeof require=="function"&&require;for(var o=0;o<r.length;o++)s(r[o]);return s})({5:[function(require,module,exports){
"use strict";

(function ($, Drupal, once) {

  Drupal.behaviors.fullcalendarTabs = {
    attach: function attach(context, settings) {
      // Add attributes from fullcalendar_view paragraph.
      $(".js-drupal-fullcalendar").attr("calendar-view-index", "0");
      $(".js-drupal-fullcalendar").attr("calendar-view-name", "events_embed");

      // Add the views embed id to the exposed filter's form action.
      // So the page will scroll to the calendar when the form is submitted.
      var embed_id = 'events-embed';
      var forms = context.querySelectorAll("#" + embed_id + " .views-exposed-form");
      forms.forEach(function (form) {
        var action = form.getAttribute('action');
        if (action.indexOf(embed_id) === -1) {
          form.setAttribute('action', action + "#" + embed_id);
        }

        // Add a hidden p description to the select as a described by element to
        // let the user know that selecting a value will automatically submit the form.
        var select = form.querySelector('select[name="topic_event_type"]');
        if (select) {
          var p = document.createElement('p');
          p.setAttribute('hidden', '');
          p.setAttribute('id', 'topic_event_type-description');
          p.innerHTML = 'Selecting a value will automatically submit the form.';
          select.parentNode.insertBefore(p, select);
          select.setAttribute('aria-describedby', 'topic_event_type-description');
        }
      });

      // Initialize ARIA tabs.
      var widget = '[data-atabs]';
      var els = context.querySelectorAll(widget);

      els.forEach(function (el) {
        new ARIAtabs(el);

        // Store active tab in storage. This is used to persist the active tab when filtering.
        var buttons = el.querySelectorAll('.js-fullcalendar-tab-button');
        buttons.forEach(function (button) {
          button.addEventListener('click', function (event) {
            // Save the data-fullcalendar-tab value to localStorage
            if (tab) {
              localStorage.setItem('Drupal.fullcalendarTabs.activeTab', button.getAttribute('data-fullcalendar-tab'));
            }
          });
        });

        // If localStorage has data-fullcalendar-tab value, set the active tab.
        var tab = localStorage.getItem('Drupal.fullcalendarTabs.activeTab');
        if (tab && el.querySelector("[data-fullcalendar-tab=\"" + tab + "\"]")) {
          el.querySelectorAll('section[data-fullcalendar-tab]').forEach(function (panel) {
            if (panel.getAttribute('data-fullcalendar-tab') === tab) {
              panel.setAttribute('aria-selected', 'true');
              panel.setAttribute('tabindex', '0');
              panel.removeAttribute('hidden');
            } else {
              panel.setAttribute('aria-selected', 'false');
              panel.setAttribute('tabindex', '-1');
              panel.setAttribute('hidden', '');
            }
          });
          el.querySelectorAll('button[data-fullcalendar-tab]').forEach(function (panel) {
            var tabElement = panel.closest('[role="tab"]');
            if (panel.getAttribute('data-fullcalendar-tab') === tab) {
              tabElement.setAttribute('aria-selected', 'true');
              tabElement.setAttribute('tabindex', '0');
            } else {
              tabElement.setAttribute('aria-selected', 'false');
              tabElement.setAttribute('tabindex', '-1');
            }
          });
        }
      });
    }
  };

  /**
   * Format the time in the fullcalendar event listing.
   *
   * @param {HTMLElement} element
   */
  function updateFullCalendarTimeFormat(element) {
    var time = element.innerText;
    time = time.replace(":00", "");
    time = time.replace("am", "a.m.");
    time = time.replace("pm", "p.m.");
    if (element.innerText !== time) {
      element.innerText = time;
    }
  }

  /**
   *  Add a mutation observer to the document that watches for any node insertions
   */
  var observer = new MutationObserver(function (mutations) {
    mutations.forEach(function (mutation) {
      if (mutation.addedNodes && mutation.addedNodes.length > 0) {
        mutation.addedNodes.forEach(function (node) {
          if (node.nodeType !== Node.ELEMENT_NODE) {
            return;
          }

          var times = once('formatTime', '.fc-time', node);
          times.forEach(updateFullCalendarTimeFormat);
        });
      }
    });
  });

  observer.observe(document, {
    childList: true,
    subtree: true
  });
})(jQuery, Drupal, once);

},{}]},{},[5]);
