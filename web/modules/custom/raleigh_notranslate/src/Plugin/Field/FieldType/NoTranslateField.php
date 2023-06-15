<?php

namespace Drupal\raleigh_notranslate\Plugin\Field\FieldType;

use Drupal\Core\Field\FieldStorageDefinitionInterface;
use Drupal\Core\Form\FormStateInterface;
use Drupal\Core\TypedData\DataDefinition;
use Drupal\text\Plugin\Field\FieldType\TextItem;
use Drupal\Core\Field\FieldItemBase;
use Drupal\Core\StringTranslation\TranslatableMarkup;

use Drupal\node\Entity\Node;
use Drupal\Core\TypedData\MapDataDefinition;
use Drupal\Core\Field\BaseFieldDefinition;

use Drupal\field\Entity\FieldStorageConfig;
use Drupal\field\Entity\FieldConfig;

/**
 * Plugin implementation of the 'text' field type.
 *
 * @FieldType(
 *   id = "notranslate",
 *   label = @Translation("No translation fields"),
 *   description = @Translation("This field stores a text with a text format."),
 *   default_widget = "no_translate_widget",
 *   default_formatter = "no_translate_formatter",
 * )
 */
class NoTranslateField extends FieldItemBase {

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
        'no_translate_fields' => [
          'type' => 'blob',
          'size' => 'big',
          'serialize' => TRUE,
        ],
      ];
      
      return $schema;
      
  }


  /**
   * {@inheritdoc}
   */
  public static function defaultStorageSettings() {
    // Get the parent field settings
    return array(
      'no_translate' => 0,
      'no_translate_fields' => [],
      'length' => 255,
      'value' => '',
    ) + parent::defaultStorageSettings();
}

  /**
   * {@inheritdoc}
   */
  public static function defaultFieldSettings() {
    return [ 
      'no_translate_fields' => []
    ] + parent::defaultFieldSettings();
  }

  /**
   * {@inheritdoc}
   */
  // public function setValue($values, $notify = TRUE) {
  //   // Treat the values as property value of the main property, if no array is
  //   // given.
  //   if (isset($values) && !is_array($values)) {
  //     $values = [static::mainPropertyName() => $values];
  //   }
  //   if (isset($values)) {
  //     $values += [
  //       'no_translate_fields' => [],
  //     ];
  //   }
  //   // Unserialize the values.
  //   if (is_string($values['no_translate_fields'])) {
  //     $values['no_translate_fields'] = unserialize($values['no_translate_fields']);
  //   }
  //   parent::setValue($values, $notify);
  // }

    /**
   * {@inheritdoc}
   */
  public function isEmpty() {
    $no_translate = $this->no_translate;
    $value = $this->value;
    $no_translate_fields = $this->no_translate_fields;

    if (!empty($no_translate_fields)) {
      return FALSE;
    }

    return $value === NULL || $value === '' || $no_translate_fields === NULL || $no_translate_fields === '';
  }


/**
 * {@inheritdoc}
 */
public static function propertyDefinitions(FieldStorageDefinitionInterface $field_definition) {
// Property Definitions defines the data the field will contain
// We add new data to the default contained data here

  $properties['no_translate'] = DataDefinition::create('boolean')
  ->setLabel(new TranslatableMarkup('Display'))
  ->setDescription(new TranslatableMarkup('Flag to control whether this file should be displayed when viewing content'));

  // Add a new property for our description text field to the field definition
  $properties['value'] = DataDefinition::create('string')
  ->setLabel(new TranslatableMarkup('No Translate'));

  $properties['no_translate_fields'] = MapDataDefinition::create()
  ->setLabel(new TranslatableMarkup('No Translate Fields'));
        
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

    $user_input = $form_state->getUserInput();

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

    $bundle = FALSE;
    $node = $form['#entity'];

    $user_input = $form_state->getUserInput();

    if ($node instanceof Node) {
      $bundle = $node->type->entity;
    }


     // Get the settings.
 $field_definitions = $node->getFieldDefinitions();

    $element['no_translate_fields']['title'] = [
      '#type' => 'checkbox',
      '#title' => $this->t('Enable <em>no translate</em>.'),
      '#default_value' =>  $settings['no_translate_fields']['title'] ?? '',
      '#description' => $this->t('Enable no translate title'),
      '#weight' => 11,
    ];

    foreach($field_definitions as $f_def) {
      if($f_def->getType() === "string" && substr($f_def->getName(), 0, 5) === "field") {
        $field_name = substr($f_def->getName(), 6);
        $element['no_translate_fields'][$field_name] = [
          '#type' => 'checkbox',
          '#title' => $this->t('Enable <em>no translate</em>.'),
          '#default_value' => $settings['no_translate_fields'][$field_name] ?? '',
          '#description' => $this->t('Enable no translate @field', ['@field' => $f_def->getName()]),
          '#weight' => 11,
        ];
      }

    }

    $element += parent::fieldSettingsForm($form, $form_state);

    return $element;

  }

}
