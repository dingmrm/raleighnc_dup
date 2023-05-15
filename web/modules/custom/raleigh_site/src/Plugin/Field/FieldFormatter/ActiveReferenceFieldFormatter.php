<?php

namespace Drupal\raleigh_site\Plugin\Field\FieldFormatter;

use Drupal\Component\Utility\Html;
use Drupal\Core\Field\FieldItemInterface;
use Drupal\Core\Field\FieldItemListInterface;
use Drupal\Core\Field\FormatterBase;
use Drupal\Core\Form\FormStateInterface;

/**
 * Plugin implementation of the 'entity_reference_progress_field_formatter' formatter.
 *
 * @FieldFormatter(
 *   id = "entity_reference_progress_field_formatter",
 *   label = @Translation("Active Reference"),
 *   field_types = {
 *     "entity_reference"
 *   }
 * )
 */
class ActiveReferenceFieldFormatter extends FormatterBase {

  /**
   * {@inheritdoc}
   */
  public static function defaultSettings() {
    return [
      // Implement default settings.
    ] + parent::defaultSettings();
  }

  /**
   * {@inheritdoc}
   */
  public function settingsForm(array $form, FormStateInterface $form_state) {
    return [
      // Implement settings form.
    ] + parent::settingsForm($form, $form_state);
  }

  /**
   * {@inheritdoc}
   */
  public function settingsSummary() {
    $summary = [];
    // Implement settings summary.

    return $summary;
  }

  /**
   * Get taxonomy terms sorted by weight.
   *
   * @param int $vid
   *   The vocabulary id.
   *
   * @return array
   *   Returns an array of term id | name.
   *
   * @throws \Drupal\Component\Plugin\Exception\InvalidPluginDefinitionException
   * @throws \Drupal\Component\Plugin\Exception\PluginNotFoundException
   */
  public static function getTaxonomyTermsSortedByWeight($vid) {

    // Initialize the items.
    $items = [];

    // Get the term storage.
    $entity_storage = \Drupal::entityTypeManager()->getStorage('taxonomy_term');

    // Query the terms sorted by weight.
    // TODO: Make sort configurable
    // TODO: Obey access restrictions for unpublished references
    $query_result = $entity_storage->getQuery()
      ->condition('vid', $vid)
      ->sort('weight', 'ASC')
      ->accessCheck(TRUE)
      ->execute();

    // Load the terms.
    $terms = $entity_storage->loadMultiple($query_result);

    foreach ($terms as $term) {
      $items[$term->id()] = $term->getName();
    }

    // Return the items.
    return $terms;
  }

  /**
   * {@inheritdoc}
   */
  public function viewElements(FieldItemListInterface $items, $langcode) {
    $values = [];

    foreach ($items as $delta => $item) {
      $values[] = $item->target_id;
    }

    $elements = [
      '#theme' => 'active_reference_formatter',
    ];

    // Get a list of available options.
    $settings = $items->getSettings();
    // TODO: Handle multiple bundles.
    $bundle = array_shift($settings['handler_settings']['target_bundles']);
    // TODO: Don't assume taxonomy terms.
    $options = $this->getTaxonomyTermsSortedByWeight($bundle);
    $status_state = 'complete';

    foreach ($options as $delta => $item) {
      if ($status_state === 'active') {
        $status_state = 'incomplete';
      }
      elseif (in_array($delta, $values)) {
        $status_state = 'active';
      }

      $elements['#items'][$delta] = [
        'id' => $delta,
        'label' => $item->label(),
        'modifier' => $status_state,
      ];
    }

    return $elements;
  }

}
