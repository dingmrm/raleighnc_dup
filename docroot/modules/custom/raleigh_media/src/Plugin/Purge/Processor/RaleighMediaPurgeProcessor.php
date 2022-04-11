<?php

namespace Drupal\raleigh_media\Plugin\Purge\Processor;

use Drupal\purge\Plugin\Purge\Processor\ProcessorBase;
use Drupal\purge\Plugin\Purge\Processor\ProcessorInterface;

/**
 * Processor for \Drupal\purge_ui\Form\PurgeBlockForm.
 *
 * @PurgeProcessor(
 *   id = "raleigh_media_purge_processor",
 *   label = @Translation("Purge Raleigh Media"),
 *   description = @Translation("Allows developers to purge raliegh media."),
 *   enable_by_default = true,
 *   configform = "",
 * )
 */
class RaleighMediaPurgeProcessor extends ProcessorBase implements ProcessorInterface {

}
