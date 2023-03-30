
(function ($, Drupal) {

  'use strict';

   /**
   * Use regex replace layout-content for phones start with (919) 996-XXXX for city lines for Google Analytics.
   */
   Drupal.behaviors.googlePhoneWrap = {
    attach: function (context) {
      
      // Set state for replace text.      
      let replaced = false;

      if (!replaced) {

        let text = $(".site__main").html();

        if(text) {
          let regex_phone = /919-?996-?\d{4}(?!([^<]*>)|(((?!<a).)*<\/a>))/g; 

          // Replace strings mathching phone number pattern with number and create phone link.
          text = text.replace(regex_phone, "<a href=\"tel:$&\">$&</a>");
      
          let regex = /<a href=\"tel:(919-?996-?\d{4})\">(919-?996-?\d{4})<\/a>/g;
      
          // Replace phone links with link pattern with phone number and add google analytics event.
          text = text.replace(regex, "<p class='call-button'><a href=\"tel:$1\" onclick=\"ga('send', 'event', { eventCategory: 'Contact', eventAction: 'Call', eventLabel: 'Mobile Button'});\">$2</a></p>");
      
          // Replace layout content.
          $(".layout-content").html(text);

          // Stop replace.
          replaced = true;

        }
    
  
        
        
      }
    }
  };
    
} (jQuery, Drupal));
    
    
    
    
    
    