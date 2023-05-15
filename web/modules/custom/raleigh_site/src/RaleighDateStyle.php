<?php

namespace Drupal\raleigh_site;

use \Twig\Extension\AbstractExtension;

/**
 * Twig extension.
 */
class RaleighDateStyle extends AbstractExtension {
  /**
   * {@inheritdoc}
   */
  public function getFilters() {
    return [
      new \Twig\TwigFilter('cor_date', [$this, 'raleighDateStyle']),
    ];
  }

  /**
   * Gets a unique identifier for this Twig extension.
   */
  public function getName() {
    return 'raleigh_site.twig_extension';
  }

  public static function raleighDateStyle($string) {
    $output = str_replace('am', 'a.m.', $string);
    $output = str_replace('pm', 'p.m.', $output);
    $output = str_replace(':00', '', $output);
    $output = str_replace('-', '&ndash;', $output);
    return $output;
  }
}
