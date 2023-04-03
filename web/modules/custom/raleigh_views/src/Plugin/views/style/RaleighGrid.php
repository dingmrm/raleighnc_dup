<?php

namespace Drupal\raleigh_views\Plugin\views\style;

use Drupal\core\form\FormStateInterface;
use Drupal\views\Plugin\views\style\StylePluginBase;

/**
 * Style plugin to render results in a grid layout.
 *
 * @ingroup views_style_plugins
 *
 * @ViewsStyle(
 *   id = "raleigh_grid",
 *   title = @Translation("Raleigh Grid"),
 *   help = @Translation("Render results in a grid layout."),
 *   theme = "views_view_raleigh_grid",
 *   display_types = { "normal" }
 * )
 */
class RaleighGrid extends StylePluginBase {
  protected $usesOptions = TRUE;
  protected $usesRowPlugin = TRUE;

  /**
   * {@inheritdoc}
   */
  protected function defineOptions() {
    $options = parent::defineOptions();
    $options['columns'] = ['default' => '3'];
    $options['classes'] = ['default' => ''];
    return $options;
  }

  /**
   * {@inheritdoc}
   */
  public function buildOptionsForm(&$form, FormStateInterface $form_state) {
    parent::buildOptionsForm($form, $form_state);

    // The number of columns to display.
    $options = [
      '2' => '2',
      '3' => '3',
      '4' => '4',
      '6' => '6',
    ];

    $form['columns'] = [
      '#type' => 'radios',
      '#title' => t('Columns'),
      '#options' => $options,
      '#default_value' => $this->options['columns'],
      '#description' => t('The number of columns to display'),
    ];

    // Extra CSS classes.
    $form['classes'] = [
      '#type' => 'textfield',
      '#title' => t('CSS classes'),
      '#default_value' => $this->options['classes'],
      '#description' => t('CSS classes for further customization of this grid.'),
    ];
  }
}
