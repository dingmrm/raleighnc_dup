<?php

namespace Drupal\raleigh_fieldformatter\Plugin\Field\FieldFormatter;

use Drupal\Core\Form\FormStateInterface;
use Drupal\Core\Config\ConfigFactoryInterface;
use Drupal\Core\Entity\ContentEntityInterface;
use Drupal\Core\Field\FieldDefinitionInterface;
use Drupal\Core\Field\FieldItemListInterface;
use Drupal\Core\Field\FormatterBase;
use Drupal\Core\Plugin\ContainerFactoryPluginInterface;
use Symfony\Component\DependencyInjection\ContainerInterface;

/**
 * Plugin implementation of the 'regex_pattern_field' formatter.
 *
 * @FieldFormatter(
 *   id = "regex_pattern_field",
 *   label = @Translation("Add GA click for phone numbers."),
 *   field_types = {
 *      "text_long",
 *      "telephone",
 *   }
 * )
 */
class RegexPatternFormatter extends FormatterBase implements ContainerFactoryPluginInterface {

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
    $summary[] = $this->getSetting('Regex Pattern Formatter');

    return $summary;
  }

  /**
   * {@inheritdoc}
   */
  public static function defaultSettings() {
    return [
      'regex_pattern_text' => '',
      'regex_replacement_text' => '',
    ] + parent::defaultSettings();
  }

  /**
   * {@inheritdoc}
   */
  public function viewElements(FieldItemListInterface $items, $langcode) {


    $element = [];

    foreach ($items as $item) {

      if($item->getFieldDefinition()->getType()) {

        $field_type = $item->getFieldDefinition()->getType();

        if($field_type === "text_long" || $field_type === "telephone") {

          $field_value = $item->getValue();

          if($field_value['value']) {

            $field_text = $field_value['value'];

            $regex_field_formatted = preg_replace(
              "/(919-?996-?\d{4})(?!([^<]*>)|(((?!<a).)*<\/a>))/", 
              "<a href=\"tel:$1\">$1</a>", 
              $field_text
            );

            $regex_field_formatted_twice = preg_replace(
              "/<a href=\"tel:(919-?996-?\d{4})\">(919-?996-?\d{4})<\/a>/", 
              "<a href=\"tel:$1\" onclick=\"ga('send', 'event', { eventCategory: 'Contact', eventAction: 'Call', eventLabel: 'Mobile Button'});\">$2</a>",  
              $regex_field_formatted 
            );

            $element[] = [
                  '#markup' =>  \Drupal\Core\Render\Markup::create($regex_field_formatted_twice),
              ];
          }

        }
      }
      
    }

   return $element;

  }

  



}
