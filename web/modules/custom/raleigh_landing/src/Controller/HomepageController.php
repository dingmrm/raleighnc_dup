<?php

namespace Drupal\raleigh_landing\Controller;

use Drupal\Core\Controller\ControllerBase;
use Drupal\config_pages\Entity\ConfigPages;

/**
 * The homepage controller class.
 */
class HomepageController extends ControllerBase {

  /**
   * The main build function.
   *
   * @return array
   *   Render build array formatted like ['key' => $key, 'label' => $label]
   */
  public function build() {
    $render = [];

    if ($homepage = ConfigPages::load('homepage')) {
      $view_builder = \Drupal::entityTypeManager()->getViewBuilder('config_pages');
      $render[] = $view_builder->view($homepage);
    }

    return $render;
  }

}
