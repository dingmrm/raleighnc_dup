<?php

namespace Drupal\raleigh_notranslate\Plugin\Field\FieldWidget;

use Drupal\Core\Field\FieldItemListInterface;
use Drupal\Core\Field\WidgetBase;
use Drupal\Core\Form\FormStateInterface;

/**
 * A widget bar.
 *
 * @FieldWidget(
 *   id = "no_translate_widget",
 *   label = @Translation("No Translate widget"),
 *   field_types = {
 *     "text",
 *     "string",
 *     "text_notranslate", 
 *     "notranslate",
 *   }
 * )
 */

 class NoTranslateWidget extends WidgetBase {

    /**
     * {@inheritdoc}
     */
    public function formElement(FieldItemListInterface $items, $delta, array $element, array &$form, FormStateInterface $form_state) {
      $value = isset($items[$delta]->value) ? $items[$delta]->value : "";
      $no_translate = isset($items[$delta]->no_translate) ? $items[$delta]->no_translate : "";

      $element = [];

      // Get field type from field item list.
      $field_type = $items->getFieldDefinition()->getType();

      // If field type is text_notranslate, then use a textarea.
      if ($field_type == 'text_notranslate') {
        
        $element['value'] = [
            '#type' => 'textfield',
            '#suffix' => "<span>" . $this->getFieldSetting("moreinfo") . "</span>",
            '#default_value' => $value,
            '#weight' => -1,
            '#attributes' => [
                'placeholder' => $this->getSetting('placeholder'),
            ],
        ];

        $element['no_translate'] = [
          '#type' => 'checkbox',
          '#title' => $this->t('Do not translate this field'),
          '#default_value' => $no_translate
        ];
      } else {

        // Create html markup for the field.
        $element['no_default_value']['#markup'] = '<p>This field has no display form.</p>';
      }

      return $element;

    }

    /**
     * {@inheritdoc}
     */
    public static function defaultSettings() {
        return [
          'placeholder' => 'Type text here',
          ] + parent::defaultSettings();
      }
    

    /**
     * {@inheritdoc}
     */
    public function settingsForm(array $form, FormStateInterface $form_state) {
      $element['placeholder'] = [
        '#type' => 'textfield',
        '#title' => 'Placeholder text',
        '#default_value' => $this->getSetting('placeholder'),
      ];
      $element['display_label'] = [
        '#type' => 'checkbox',
        '#title' => $this
          ->t('Use field label instead of the "On" label as the label.'),
        '#default_value' => $this
          ->getSetting('display_label'),
        '#weight' => -1,
      ];
      return $element;
      }


    /**
    * {@inheritdoc}
    */
    public function settingsSummary() {
      $summary = [];
      $summary[] = $this->t("placeholder text: @placeholder", array("@placeholder" => $this->getSetting("placeholder")));
     
      $display_label = $this->getSetting('display_label');
    
     $summary[] = $this->t('Use field label: @display_label', [
      '@display_label' => $display_label ? $this
        ->t('Yes') : $this
        ->t('No'),
      ]);

      return $summary;
    }



  }