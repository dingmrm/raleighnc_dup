<?php 

namespace Drupal\raleigh_archive;

use Drupal\Component\Datetime\TimeInterface;
use Drupal\Core\Entity\EntityTypeManagerInterface;
use Drupal\Core\Logger\LoggerChannelFactoryInterface;

/**
 * Service to archive new article content with news article_type (5316) and 3 years old (created).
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

  public function getCurrentRequestTime() {
    return $this->time->getRequestTime();
  }

  public function archiveContent() {
    // Get the current date and time.
    $current_time = $this->getCurrentRequestTime();

    // Calculate the timestamp for years ago.
    $years_ago = strtotime('-3 years', $current_time);

    $nids = $this->entityTypeManager->getStorage('node')->getQuery()
            ->addTag('moderation_tag')
            ->accessCheck(FALSE)
            ->condition('type', 'news') // Adjust 'news' to your content type.
            ->condition('changed', $years_ago, '<=')
            ->execute();

    foreach ($nids as $nid) {
      $node = $this->entityTypeManager->getStorage('node')->load($nid);
      if($node instanceof \Drupal\node\NodeInterface) {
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