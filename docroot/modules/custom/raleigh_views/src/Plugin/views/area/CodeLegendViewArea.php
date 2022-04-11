<?php

/**
 * @file
 * Contains \Drupal\raleigh_views\Plugin\views\area\CodeLegendViewArea.
 */

namespace Drupal\raleigh_views\Plugin\views\area;

use Drupal\Core\Form\FormStateInterface;
use Drupal\Core\StringTranslation\TranslatableMarkup;
use Drupal\views\Plugin\views\area\AreaPluginBase;

/**
 * Views area CodeLegendViewArea handler.
 *
 * @ingroup views_area_handlers
 *
 * @ViewsArea("code_legend_view_area")
 */
class CodeLegendViewArea extends AreaPluginBase {

  /**
   * {@inheritdoc}
   */
  protected function defineOptions() {
    $options = parent::defineOptions();

    $options['title'] = [
      'default' => new TranslatableMarkup('Status Codes'),
    ];
    $options['code_red'] = [
      'default' => new TranslatableMarkup('Indicates Closed Alert'),
    ];
    $options['code_yellow'] = [
      'default' => new TranslatableMarkup('Indicates status will be an on site decision'),
    ];
    $options['code_green'] = [
      'default' => new TranslatableMarkup('Indicates Alert has Ended'),
    ];

    return $options;
  }

  /**
   * {@inheritdoc}
   */
  public function buildOptionsForm(&$form, FormStateInterface $form_state) {
    parent::buildOptionsForm($form, $form_state);

    $form['title'] = [
      '#type' => 'textfield',
      '#title' => $this->t('Title'),
      '#default_value' => $this->options['title'],
      '#description' => $this->t('Override the title of this view when it is empty. The available global tokens below can be used here.'),
    ];

    $form['code_red'] = [
      '#type' => 'textfield',
      '#title' => $this->t('Code Red description'),
      '#default_value' => $this->options['code_red'],
      '#description' => $this->t('Describe code Red status.'),
    ];

    $form['code_yellow'] = [
      '#type' => 'textfield',
      '#title' => $this->t('Code Yellow description'),
      '#default_value' => $this->options['code_yellow'],
      '#description' => $this->t('Describe code Yellow status.'),
    ];

    $form['code_green'] = [
      '#type' => 'textfield',
      '#title' => $this->t('Code Green description'),
      '#default_value' => $this->options['code_green'],
      '#description' => $this->t('Describe code Green status.'),
    ];
  }

  /**
   * {@inheritdoc}
   */
  public function render($empty = FALSE) {
    // We check if the views result are empty, or if the settings of this area
    // force showing this area even if the view is empty.
    $output = [];
    if (!$empty || !empty($this->options['empty'])) {
      $output['code_legend'] = [
        '#theme' => 'raleigh_code_legend',
        '#title' => $this->options['title'],
        '#codes' => [
          'red' => [
            'label' => new TranslatableMarkup('Code Red'),
            'description' => $this->options['code_red'],
          ],
          'yellow' => [
            'label' => new TranslatableMarkup('Code Yellow'),
            'description' => $this->options['code_yellow'],
          ],
          'green' => [
            'label' => new TranslatableMarkup('Code Green'),
            'description' => $this->options['code_green'],
          ],
        ],
      ];
    }

    return $output;
  }

}
