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
 *   id = "raleigh_directory_list",
 *   title = @Translation("Raleigh Directory List"),
 *   help = @Translation("Render results in a Directory List component."),
 *   theme = "views_view_directory_list",
 *   display_types = { "normal" }
 * )
 */
class RaleighDirectoryList extends StylePluginBase {
  /**
   * {@inheritdoc}
   */
  protected $usesOptions = TRUE;

  /**
   * {@inheritdoc}
   */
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
}
