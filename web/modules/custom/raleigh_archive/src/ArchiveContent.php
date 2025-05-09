<?php

namespace Drupal\raleigh_archive;

use Drupal\Component\Datetime\TimeInterface;
use Drupal\Core\Datetime\DrupalDateTime;
use Drupal\Core\Entity\EntityTypeManagerInterface;
use Drupal\Core\Logger\LoggerChannelFactoryInterface;
use Drupal\node\NodeInterface;

/**
 * Service to archive news content 3 years old (updated).
 */
class ArchiveContent {
  /**
   * @var \Drupal\Component\Datetime\TimeInterface
   */
  protected $time;

  /**
   * @var \Drupal\Core\Entity\EntityTypeManagerInterface
   */
  protected $entityTypeManager;

  /**
   * @var \Drupal\Core\Logger\LoggerChannelInterface
   */
  protected $logger;

  /**
   * The class constructor.
   *
   * @param \Drupal\Component\Datetime\TimeInterface $time
   * @param \Drupal\Core\Entity\EntityTypeManagerInterface $entity_type_manager
   * @param \Drupal\Core\Logger\LoggerChannelFactoryInterface $logger_factory
   */
  public function __construct(TimeInterface $time, EntityTypeManagerInterface $entity_type_manager, LoggerChannelFactoryInterface $logger_factory) {
    $this->time = $time;
    $this->entityTypeManager = $entity_type_manager;
    $this->logger = $logger_factory->get('raleigh_archive');
  }

  /**
   * Get the current request time.
   */
  public function getCurrentRequestTime() {
    return $this->time->getRequestTime();
  }

  /**
   * Archive content older than 18 months.
   */
  public function archiveNews() {
    // Get the current date and time.
    $current_time = $this->getCurrentRequestTime();

    // Calculate the timestamp for 18 months ago.
    $time_ago = strtotime('-18 months', $current_time);

    $nids = $this->entityTypeManager->getStorage('node')->getQuery()
      ->addTag('moderation_tag')
      ->accessCheck(FALSE)
      ->condition('type', 'news')
      ->condition('changed', $time_ago, '<=')
      ->execute();

    foreach ($nids as $nid) {
      $node = $this->entityTypeManager->getStorage('node')->load($nid);
      if ($node instanceof NodeInterface) {
        if ($node && $node->hasField('moderation_state')) {
          $currentModerationState = $node->get('moderation_state')->value;
          if ($currentModerationState !== 'archived') {
            $node->set('moderation_state', 'archived');
            $node->save();
            $this->logger->notice('Node with ID @nid has been archived.', ['@nid' => $nid]);
          }
        }
      }
    }
  }

  /**
   * Archive events older than 3 months.
   */
  public function archiveEvents() {
    // Get the current date and time.
    $current_time = $this->getCurrentRequestTime();

    // Calculate the timestamp for 18 months ago.
    $time_ago = strtotime('-3 months', $current_time);

    // Convert the timestamp to date format.
    $start_date = date('Y-m-d\TH:i:s', $time_ago);
    $end_date = date('Y-m-d\TH:i:s', $current_time);

    $start_date = new DrupalDateTime($start_date);
    $end_date = new DrupalDateTime($end_date);

    $nids_wo_end_date = $this->entityTypeManager->getStorage('node')->getQuery()
      ->accessCheck(FALSE)
      ->addTag('moderation_tag')
      ->condition('type', 'event')
      ->condition('field_date.end_value', NULL, 'IS NULL')
      ->condition('field_date.value', $start_date, '<=')
      ->sort('field_date.value', 'DESC')
      ->execute();

    $nids_with_end_date = $this->entityTypeManager->getStorage('node')->getQuery()
      ->accessCheck(FALSE)
      ->addTag('moderation_tag')
      ->condition('type', 'event')
      ->condition('field_date.end_value', $start_date, '<=')
      ->condition('field_date.value', $start_date, '<=')
      ->sort('field_date.value', 'DESC')
      ->execute();

    $nids = array_merge($nids_wo_end_date, $nids_with_end_date);

    foreach ($nids as $nid) {
      $node = $this->entityTypeManager->getStorage('node')->load($nid);
      if ($node instanceof NodeInterface) {
        if ($node && $node->hasField('moderation_state')) {
          $currentModerationState = $node->get('moderation_state')->value;
          if ($currentModerationState !== 'archived') {
            $node->set('moderation_state', 'archived');
            $node->save();
            $this->logger->notice('Node with ID @nid has been archived.', ['@nid' => $nid]);
          }
        }
      }
    }
  }

}
