<?php

/**
 * @file
 */

use Drupal\node\Entity\Node;

/**
 * @file
 * Create a new node for archive content using the news content type.
 */
$node = Node::create([
  'type' => 'news',
  'title' => 'Raleigh Archive Content TEST ME',
  'created' => strtotime('-3 years'),
]);

$node->save();

// Get the current created and changed dates.
$current_created_date = $node->getCreatedTime();
$current_changed_date = $node->getChangedTime();

// Calculate the new dates (3 years older).
$new_created_date = strtotime('-18 months', $current_created_date);
$new_changed_date = strtotime('-18 months', $current_changed_date);

// Update the node with the new dates.
$node->setCreatedTime($new_created_date);
$node->setChangedTime($new_changed_date);


// Edit a core field (title) to trigger Last Saved date update.
$node->setTitle($node->getTitle());
$node->set('moderation_state', 'published');

// Save the node.
$node->save();

print_r('Updated news: ' . $node->id() . PHP_EOL);
