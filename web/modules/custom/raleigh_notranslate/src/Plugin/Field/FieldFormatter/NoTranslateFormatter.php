<?php

namespace Drupal\raleigh_notranslate\Plugin\Field\FieldFormatter;

use Drupal\Core\Form\FormStateInterface;
use Drupal\Core\Config\ConfigFactoryInterface;
use Drupal\Core\Entity\ContentEntityInterface;
use Drupal\Core\Field\FieldDefinitionInterface;
use Drupal\Core\Field\FieldItemListInterface;
use Drupal\Core\Field\FormatterBase;
use Drupal\Core\Plugin\ContainerFactoryPluginInterface;
use Symfony\Component\DependencyInjection\ContainerInterface;
use Drupal\Core\Template\Attribute;

/**
 * Plugin implementation of the 'no_translate_field' formatter.
 *
 * @FieldFormatter(
 *   id = "no_translate_formatter",
 *   label = @Translation("No Translate"),
 *   field_types = {
 *     "string",
 *     "text_notranslate",
 *     "notranslate",
 *   }
 * )
 */
class NoTranslateFormatter extends FormatterBase implements ContainerFactoryPluginInterface {

  /**
   * The config factory.
   *
   * @var \Drupal\Core\Config\ConfigFactoryInterface
   */
  protected $configFactory;

  /**
   * Construct a MyFormatter object.
   *
   * @param string $plugin_id
   *   The plugin_id for the plugin instance.
   * @param mixed $plugin_definition
   *   The plugin implementation definition.
   * @param \Drupal\Core\Field\FieldDefinitionInterface $field_definition
   *   Defines an interface for entity field definitions.
   * @param array $settings
   *   The formatter settings.
   * @param string $label
   *   The formatter label display setting.
   * @param string $view_mode
   *   The view mode.
   * @param array $third_party_settings
   *   Any third party settings.
   * @param \Drupal\Core\Config\ConfigFactoryInterface $config_factory
   *   Config factory service.
   */
  public function __construct($plugin_id, $plugin_definition, FieldDefinitionInterface $field_definition, array $settings, $label, $view_mode, array $third_party_settings, ConfigFactoryInterface $config_factory) {
    parent::__construct($plugin_id, $plugin_definition, $field_definition, $settings, $label, $view_mode, $third_party_settings);

    $this->configFactory = $config_factory;
  }

  /**
   * {@inheritdoc}
   */
  public static function create(
    ContainerInterface $container,
    array $configuration,
    $plugin_id,
    $plugin_definition
  ) {
    return new static(
      $plugin_id,
      $plugin_definition,
      $configuration['field_definition'],
      $configuration['settings'],
      $configuration['label'],
      $configuration['view_mode'],
      $configuration['third_party_settings'],
      $container->get('config.factory')
    );
  }

  /**
   * {@inheritdoc}
   */
  public function settingsSummary() {
    $summary = [];
    $summary[] = $this->getSetting('No tranlsation formatter');

    return $summary;
  }

  /**
   * {@inheritdoc}
   */
  public static function defaultSettings() {
    return [
      'no_translate_markup' => '',
    ] + parent::defaultSettings();
  }

  /**
   * {@inheritdoc}
   */
  public function viewElements(FieldItemListInterface $items, $langcode) {

    // Return value for the field.
    $element = [];

    foreach ($items as $item) {
      
      $field_type = $item->getFieldDefinition()->getType();
      $text = $item->getValue();

      // Set attributes for menu list item.
      $attributes = [];

      if($field_type === "string" || $field_type === "notranslate") {
        // Set attributes for menu list item.
        $attributes = new Attribute([
          'translate' => 'no',
        ]);

        
        if(isset($text['value'])) {

          $element[] = [
            '#type' => 'html_tag',
            '#tag' => 'span',
            '#attributes' => $attributes,
            '#value' => $text['value'],
          ];

        }

      } else if($field_type === "text_notranslate") {

          if(isset($text['no_translate']) && $text['no_translate'] === "1") {
            // Set attributes for menu list item.
            $attributes = new Attribute([
              'translate' => 'no',
            ]);

            $element[] = [
              '#type' => 'html_tag',
              '#tag' => 'span',
              '#attributes' => $attributes,
              '#value' => $text['value'],
            ];

          } else {

            $element[] = [
              '#markup' =>  \Drupal\Core\Render\Markup::create($text['value']),
            ];

          }    
        }
    }
    
    return $element;

  }

}
