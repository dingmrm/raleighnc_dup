<?php

namespace Drupal\raleigh_share\Plugin\Block;

use Drupal\Core\Block\BlockBase;

/**
 * Provides a block with social media sharing buttons.
 *
 * @Block(
 *   id = "socialshareblock",
 *   admin_label = @Translation("Social share block"),
 *   category = @Translation("Raleigh"),
 * )
 */
class RaleighSocialShareBlock extends BlockBase {

  /**
   * {@inheritdoc}
   */
  public function build() {
    $output = [
      '#cache' => [
        'tags' => $this->getCacheTags(),
      ],
      '#theme' => 'social_share',
    ];
    return $output;
  }

}
