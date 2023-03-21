
(function ($, Drupal) {

  'use strict';

   /**
   * Use regex replace layout-content for phones start with (919) 996-XXXX for city lines for GA analytics.
   */
   Drupal.behaviors.googlePhoneWrap = {
    attach: function (context) {
      let replaced = false;

      if (!replaced) {

        var text = $(".layout-content").html();
    
        var regex_phone = /((919-?))?996-?\d{4}(?!([^<]*>)|(((?!<a).)*<\/a>))/g; 
    
        text = text.replace(regex_phone, "<a href=\"tel:$&\">$&</a>");
    
        var regex = /<a href=\"tel:(919-?996-?\d{4})\">(.*)<\/a>/g;
    
        let match_phones = text.match(regex);
    
        let phone_numbers = match_phones[0].replace(/^\d{7}$/, match_phones[0]);

        console.log("what is " + phone_numbers);
    
        text = text.replace(regex, "<p class='call-button'><a href=\"tel:$1\" onclick=\"ga('send', 'event', { eventCategory: 'Contact', eventAction: 'Call', eventLabel: 'Mobile Button'});\">$2</a></p>");
    
        $(".layout-content").html(text);
  
        replaced = true;
        
      }
    }
  };
    
} (jQuery, Drupal));
    
    
    
    
    
    