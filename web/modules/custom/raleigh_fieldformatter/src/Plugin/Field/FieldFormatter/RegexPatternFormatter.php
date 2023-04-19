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
 *   label = @Translation("Regex pattern filter."),
 *   field_types = {
 *      "string_long",
 *      "string",
 *      "text_long"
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



  // let regex_phone = /919-?996-?\d{4}(?!([^<]*>)|(((?!<a).)*<\/a>))/g; 

  // // Replace strings mathching phone number pattern with number and create phone link.
  // text = text.replace(regex_phone, "<a href=\"tel:$&\">$&</a>");

  // let regex = /<a href=\"tel:(919-?996-?\d{4})\">(919-?996-?\d{4})<\/a>/g;

  // // Replace phone links with link pattern with phone number and add google analytics event.
  // text = text.replace(regex, "<p class='call-button'><a href=\"tel:$1\" onclick=\"ga('send', 'event', { eventCategory: 'Contact', eventAction: 'Call', eventLabel: 'Mobile Button'});\">$2</a></p>");



  /**
   * {@inheritdoc}
   */
  public function viewElements(FieldItemListInterface $items, $langcode) {
    // $element = [];
    $element = [];

    // $regex_format = $this->getSetting('regex_formatted_text');

   // dump($items);
    foreach ($items as $item) {


    //dump($item->getValue()['value']);


      if($item->getFieldDefinition()->getType()) {

        $field_type = $item->getFieldDefinition()->getType();

        if($field_type === "text_long") {

          $regex_pattern = (string) $this->getSetting("regex_pattern_text");
          $regex_replacement = (string) $this->getSetting("regex_replacement_text");


          $field_value = $item->getValue()['value'];

          $regex_field_formatted = preg_replace($regex_pattern, $regex_replacement, $field_value);


          $item->setValue($regex_field_formatted);

          //$element[] = $regex_field_formatted;

          $element[] = [
                '#type' => 'markup',
                '#markup' => $regex_field_formatted
            ];

        }
      }
      
    }

   return $element;
  }

  /**
   * {@inheritdoc}
   */
  public function settingsForm(array $form, FormStateInterface $form_state) {
    $form = parent::settingsForm($form, $form_state);

      //create tableset wrapper
    $form['regex_pattern_fieldset'] = [
      '#type' => 'fieldset',
      '#title' => 'Regex Pattern formatter.',
      '#description' => 'Enter the fields for preg_replace.',
      '#prefix' => '<div id="regex-pattern-fieldset">',
      '#suffix' => '</div>',
    ];

      //create first row for table header
      $form['regex_pattern_fieldset']['table-row'] = [
        '#type' => 'table',
        '#empty' => 'No links to display.',
  
        // // TableDrag: Each array value is a list of callback arguments for
        // // drupal_add_tabledrag(). The #id of the table is automatically
        // // prepended; if there is none, an HTML ID is auto-generated.
        // '#tabledrag' => [
        //   [
        //     'action' => 'order',
        //     'relationship' => 'sibling',
        //     'group' => 'table-sort-weight',
        //   ],
        // ],
      ];

    // Check to see the num of items in form
    if (!$form_state->has('num_rows')) {
      $form_state->set('num_rows', 1);
    }
  
    // Get num of items and set form display for fields
    $num_rows = $form_state->get('num_rows');


    // if(!isset($num_rows)) {
    //   $num_rows = 1;
    // }

    for ($i = 0; $i < $num_rows; $i++) {

        $form['regex_pattern_fieldset']['table-row'][$i]['regex_pattern_text'] = [
          '#type' => 'textfield',
          '#title' => $this->t('Enter a Regex Pattern text.'),
          '#default_value' => $this->getSetting('regex_pattern_text'),
        ];
    
        $form['regex_pattern_fieldset']['table-row'][$i]['regex_replacement_text'] = [
          '#type' => 'textfield',
          '#title' => $this->t('Enter a Regex replacement text.'),
          '#default_value' => $this->getSetting('regex_replacement_text'),
        ];
  }






    // Set actions for form submit
    $form['regex_pattern_fieldset']['actions'] = [
      '#type' => 'actions'
    ];

    // Add more item button
    $form['regex_pattern_fieldset']['actions']['add_item'] = [
      '#type' => 'submit',
      '#value' => t('Add link'),
      '#submit' => [[$this, 'addOne']],
      '#attributes' => [
        'class' => ['use-ajax']],
      '#ajax' => [
        'callback' => [$this, 'addmoreCallback'],
        'wrapper' => 'regex-pattern-fieldset',
      ],
      '#limit_validation_errors' => [],
    ];

    // Remove item when items have been added
    if ($num_rows > 1) {
      $form['regex_pattern_fieldset']['actions']['remove_item'] = [
        '#type' => 'submit',
        '#value' => $this->t('Remove link'),
        '#submit' => [[$this, 'removeCallback']],
        '#attributes' => [
          'class' => ['use-ajax']],
        '#ajax' => [
          'callback' => [$this, 'addmoreCallback'],
          'wrapper' => 'regex-pattern-fieldset',
        ],
        '#limit_validation_errors' => [],
      ];
    }

    return $form;

  }

    /**
   * @param array $form
   * @param \Drupal\Core\Form\FormStateInterface $form_state
   */
  public function addOne(array &$form, FormStateInterface $form_state) {

    $name_field = $form_state->get('num_rows');

    $add_button = $name_field + 1;
    $form_state->set('num_rows', $add_button);

    $last_weight = $form_state->get('last_weight');
    $last_weight = $last_weight + 1;
    $form_state->set('last_weight', $last_weight);

    $form_state->setRebuild();
  }

  /**
   * @param array $form
   * @param \Drupal\Core\Form\FormStateInterface $form_state
   * @return mixed
   */
  public function addmoreCallback(array &$form, FormStateInterface $form_state) {
    // The form passed here is the entire form, not the subform that is
    // passed to non-AJAX callback.
    return $form['fields']['field_contact']['plugin']['settings_edit_form'];
  }

  /**
   * @param array $form
   * @param \Drupal\Core\Form\FormStateInterface $form_state
   */
  public function removeCallback(array &$form, FormStateInterface $form_state) {

    $name_field = $form_state->get('num_rows');

    if ($name_field > 1) {
      $remove_button = $name_field - 1;
      $form_state->set('num_rows', $remove_button);
    }

    $last_weight = $form_state->get('last_weight');
    $last_weight = $last_weight - 1;
    $form_state->set('last_weight', $last_weight);

    $form_state->setRebuild();

  }



}
