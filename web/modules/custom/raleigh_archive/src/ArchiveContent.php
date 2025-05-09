<?php

namespace Drupal\raleigh_archive;

use Drupal\Component\Datetime\TimeInterface;
use Drupal\Core\Datetime\DrupalDateTime;
use Drupal\Core\Entity\EntityTypeManagerInterface;
use Drupal\Core\Logger\LoggerChannelFactoryInterface;
use Drupal\Core\State\StateInterface;
use Drupal\node\NodeInterface;

/**
 * Service to archive news content 3 years old (updated).
 */
class ArchiveContent {

  /**
   * Timestamp every 24 hours.
   */
  const TIME_TO_ARCHIVE = 86400;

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
   * The state service.
   *
   * @var \Drupal\Core\State\StateInterface
   */
  private $state;

  /**
   * The class constructor.
   *
   * @param \Drupal\Component\Datetime\TimeInterface $time
   * @param \Drupal\Core\Entity\EntityTypeManagerInterface $entity_type_manager
   * @param \Drupal\Core\Logger\LoggerChannelFactoryInterface $logger_factory
   * @param \Drupal\Core\State\StateInterface $state
   */
  public function __construct(
    TimeInterface $time,
    EntityTypeManagerInterface $entity_type_manager,
    LoggerChannelFactoryInterface $logger_factory,
    StateInterface $state,
  ) {
    $this->time = $time;
    $this->entityTypeManager = $entity_type_manager;
    $this->logger = $logger_factory->get('raleigh_archive');
    $this->state = $state;
  }

  /**
   * Get the time to archive.
   *
   * @return int
   *   The time to archive.
   */
  public function timeToArchive() {
    return self::TIME_TO_ARCHIVE;
  }

  /**
   * Get the current request time.
   */
  public function getCurrentRequestTime() {
    return $this->time->getRequestTime();
  }

  /**
   * Determine when to send the notification.
   *
   * @param int $time_diff
   *   The time difference.
   *
   * @return bool
   */
  public function whenToArchive($time_diff) {
    return $time_diff >= $this->timeToArchive();
  }

  /**
   * Check if 24 hours have passed since the last execution.
   *
   * @return bool
   *   TRUE if 24 hours have passed, FALSE otherwise.
   */
  public function isTimeToArchive(): bool {
    // Get the last execution time from the state.
    $time_to_archive = $this->state->get('raleigh_archive.time_to_archive', 0);

    // Get the current time.
    $current_time = $this->getCurrentRequestTime();

    // Check if 24 hours (86400 seconds) have passed.
    if (($current_time - $time_to_archive) >= self::TIME_TO_ARCHIVE) {
      // Update the state with the current time.
      $this->state->set('raleigh_archive.time_to_archive', $current_time);
      return TRUE;
    }

    return FALSE;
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

  /**
   * Archive content.
   */
  public function archiveContent() {
    $time_to_archive = $this->isTimeToArchive();
    if ($time_to_archive) {
      $this->archiveNews();
      $this->archiveEvents();
      $this->logger->notice('Content has been archived.');
    }
  }

}
