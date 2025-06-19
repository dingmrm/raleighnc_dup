<?php

/**
 * @file
 * Drupal hooks provided by the Drush package.
 */

use Drupal\node\Entity\Node;

/**
 * Populates the core_services entityqueue with all core_service nodes in alphabetical order.
 */
function raleigh_site_deploy_populate_core_service_entityqueue(array &$sandbox): string {
  // Load the entityqueue.
  /** @var \Drupal\entityqueue\EntitySubqueueInterface $queue */
  $queue = \Drupal::entityTypeManager()->getStorage('entity_subqueue')->load('core_services');
  if (!$queue) {
    return t('EntityQueue "core_services" not found.');
  }

  // Load all core_service nodes.
  $query = \Drupal::entityQuery('node')
    ->condition('type', 'service_core')
    ->accessCheck(FALSE);

  // Exclude those already in queue.
  $queued_nids = [];
  foreach ($queue->items->getValue() as $item) {
    $queued_nids[] = $item['target_id'];
  }
  if (!empty($queued_nids)) {
    $query->condition('nid', $queued_nids, 'NOT IN');
  }

  $nids = $query->execute();

  if (empty($nids)) {
    return t('No core_service nodes found.');
  }

  // Load the nodes and sort them alphabetically by title.
  $nodes = Node::loadMultiple($nids);
  usort($nodes, function ($a, $b) {
    return strcmp($a->getTitle(), $b->getTitle());
  });

  // Add the nodes to the entityqueue.
  foreach ($nodes as $node) {
    $queue->addItem($node);
  }
  $queue->save();

  return t('Added @count core_service nodes to the core_services entityqueue.', ['@count' => count($nodes)]);
}

/**
 * COR-1754: Archive item on Stale Content review email. Resave Page revisions to use page_editor_workflow.
 */
function raleigh_site_deploy_resave_page_revision_archived() {
  // Resave all page nodes to ensure the archived state is set as default revision.
  $node_storage = \Drupal::entityTypeManager()->getStorage('node');
  $query = $node_storage->getQuery()
    ->accessCheck(FALSE)
    ->condition('type', 'page');
  $nids = $query->execute();

  if (!empty($nids)) {
    $nodes = $node_storage->loadMultiple($nids);
    foreach ($nodes as $node) {
      // Load the node revision.
      $revision = \Drupal::entityTypeManager()->getStorage('node')->loadRevision($node->getRevisionId());
      // Save revision without creating a new one.
      $revision->original = $revision;
      $revision->setSyncing(TRUE);
      $revision->save();
      \Drupal::logger('raleigh_site')->notice('Node with ID @nid has been resaved.', ['@nid' => $node->id()]);
    }

    \Drupal::logger('raleigh_site')->notice('All page nodes have been resaved to use page_editor_workflow.');
  }
  else {
    \Drupal::logger('raleigh_site')->warning('No page nodes found.');
  }

}
