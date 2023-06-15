<?php

namespace Drupal\raleigh_notranslate\Plugin\Field\FieldType;

use Drupal\Core\Field\FieldStorageDefinitionInterface;
use Drupal\Core\Form\FormStateInterface;
use Drupal\Core\TypedData\DataDefinition;
use Drupal\text\Plugin\Field\FieldType\TextItem;
use Drupal\Core\Field\FieldItemBase;
use Drupal\Core\StringTranslation\TranslatableMarkup;

/**
 * Plugin implementation of the 'text' field type.
 *
 * @FieldType(
 *   id = "text_notranslate",
 *   label = @Translation("Text (formatted) no translation on this field."),
 *   description = @Translation("This field stores a text with a text format."),
 *   category = @Translation("Text"),
 *   default_widget = "no_translate_widget",
 *   default_formatter = "no_translate_formatter",
 * )
 */
class TextNoTranslateField extends FieldItemBase {

  /**
   * {@inheritdoc}
   */
  public static function schema(FieldStorageDefinitionInterface $field_definition) {
       // Get the parent schema
       $schema['columns'] = [
        'value' => [
          'type' => 'varchar',
          'length' => $field_definition->getSetting("length"),
        ],
        'no_translate' => [
          'description' => 'Flag to control whether this file should be displayed when viewing content.',
          'type' => 'int',
          'size' => 'tiny',
          'unsigned' => TRUE,
          'default' => 1,
        ],
        ];


       return $schema;
  }

  /**
   * {@inheritdoc}
   */
  public static function defaultStorageSettings() {
    // Get the parent field settings
    $settings = parent::defaultFieldSettings();

    $settings['no_translate'] = 0;
    $settings['length'] = 255;
    $settings['value'] = '';

    return $settings;

  }

  /**
   * {@inheritdoc}
   */
  public static function propertyDefinitions(FieldStorageDefinitionInterface $field_definition) {
  // Property Definitions defines the data the field will contain
  // We add new data to the default contained data here

    $properties['display'] = DataDefinition::create('boolean')
    ->setLabel(new TranslatableMarkup('Display'))
    ->setDescription(new TranslatableMarkup('Flag to control whether this file should be displayed when viewing content'));

    // Add a new property for our description text field to the field definition
    $properties['value'] = DataDefinition::create('string')
    ->setLabel(new TranslatableMarkup('No Translate'));
          
    // Return our updated property definitions
    return $properties;

  }
  

  /**
   * {@inheritdoc}
   */
  public function storageSettingsForm(array &$form, FormStateInterface $form_state, $has_data) {
    $element = [];

    parent::storageSettingsForm($form, $form_state, $has_data);

    // Get the current settings
    $settings = $this->getSettings();

    // Add the description field enabling checkbox
    $element['value'] = [
        '#type' => 'checkbox',
        '#title' => t('<em>No translate</em> field'),
        '#default_value' => $settings['value'],
        '#description' => t('Set no translation for text in field.'),
        '#weight' => 8,
    ];
  
    return $element;

  }

    /**
   * {@inheritdoc}
   */
  public function fieldSettingsForm(array $form, FormStateInterface $form_state) {
    $element = [];
    $settings = $this->getSettings();

    // $element['field_notranslate'] = [
    //   '#type' => 'checkbox',
    //   '#title' => $this->t('Enable <em>no translate</em> field'),
    //   '#default_value' => $settings['value'] ?? '',
    //   '#description' => $this->t('The description field allows users to enter a description about the uploaded file.'),
    //   '#weight' => 11,
    // ];

    //   // Add the description field enabling checkbox
    //   $element['value'] = [
    //     '#type' => 'checkbox',
    //     '#title' => t('<em>No translate</em> field'),
    //     '#default_value' => $settings['value'],
    //     '#description' => t('Set no translation for text in field.'),
    //     '#weight' => 8,
    // ];
  
    return $element;
  }

}
