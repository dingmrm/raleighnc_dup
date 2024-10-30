<?php

/**
 * @file
 * Drupal hooks provided by the Drush package.
 */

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
  $nodes = \Drupal\node\Entity\Node::loadMultiple($nids);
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