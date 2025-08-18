(function ($, Drupal, drupalSettings ) {
    Drupal.behaviors.raleighCudo = {
        attach: function (context, settings) {
            $( 'body' ).on( 'click', '.cludo-button', function() {
                $( '.assistant-suggested-pages-region' ).html( '<div class="cludo-assistant-override">' + drupalSettings.raleigh_cludo.rightRailContent + '</div>' );
            });
        }
    }       
})(jQuery, Drupal, drupalSettings);