<?php

use Drupal\taxonomy\Entity\Term;
use Drupal\taxonomy\Entity\Vocabulary;

/**
 * Copies the value from one field to another empty field.
 *
 * @param array $sandbox
 *   The batch operation sandbox.
 * @param string $bundle
 *   The node bundle.
 * @param string $source_field
 *   The source field name.
 * @param string $dest_field
 *   The destination field.
 * @param int $nodes_per_batch
 *   The amount of nodes to update at a given time.
 */
function raleigh_site_copy_field_values(array &$sandbox, $bundle, $source_field, $dest_field, $nodes_per_batch = 20) {
  $storage = \Drupal::entityTypeManager()->getStorage('node');

  // Initialize some variables during the first pass through.
  if (!isset($sandbox['total'])) {
    $query = $storage->getQuery()
      ->condition('type', $bundle)
      ->notExists($dest_field)
      ->exists($source_field)
      ->accessCheck(FALSE);
    $nids = $query->execute();
    $sandbox['total'] = count($nids);
    $sandbox['ids'] = array_chunk($nids, $nodes_per_batch);
    $sandbox['current'] = 0;
  }

  if ($sandbox['total'] == 0) {
    $sandbox['#finished'] = 1;
    return;
  }

  $nids = array_shift($sandbox['ids']);
  $nodes = $storage->loadMultiple($nids);

  /* @var $node \Drupal\node\NodeInterface $node */
  foreach ($nodes as $node) {
    $node->$dest_field = $node->$source_field;
    $node->save();
    $sandbox['current']++;
  }

  $sandbox['#finished'] = min(($sandbox['current'] / $sandbox['total']), 1);
}


/**
 * Copies the value from one field to another empty field.
 *
 * @param array $sandbox
 *   The batch operation sandbox.
 * @param string $bundle
 *   The node bundle.
 * @param string $source_field
 *   The source field name.
 * @param int $nodes_per_batch
 *   The amount of nodes to update at a given time.
 */
function raleigh_site_copy_org_unit_values(array &$sandbox, $bundle, $source_field, $nodes_per_batch = 20) {
  $storage = \Drupal::entityTypeManager()->getStorage('node');

  // Initialize some variables during the first pass through.
  if (!isset($sandbox['total'])) {
    $query = $storage->getQuery()
      ->condition('type', $bundle)
      ->exists($source_field)
      ->accessCheck(FALSE);
    $nids = $query->execute();
    $sandbox['total'] = count($nids);
    $sandbox['ids'] = array_chunk($nids, $nodes_per_batch);
    $sandbox['current'] = 0;
    $sandbox['department_nids'] = raleigh_site_get_departments();
    $sandbox['division_or_service_unit_nids'] = raleigh_site_get_division_or_service_units();
  }

  if ($sandbox['total'] == 0) {
    $sandbox['#finished'] = 1;
    return;
  }

  $nids = array_shift($sandbox['ids']);
  $nodes = $storage->loadMultiple($nids);

  /* @var $node \Drupal\node\NodeInterface $node */
  foreach ($nodes as $node) {
    $should_save = FALSE;
    // Create buckets for each possible destination.
    $destination = [
      'field_department' => [],
      'field_division_or_service_unit' => [],
    ];

    // Get an array of target_ids from the source field.
    $source_references = array_column($node->$source_field->getValue(), 'target_id');

    foreach ($source_references as $target_id) {
      if (in_array($target_id, $sandbox['department_nids'])) {
        $destination['field_department'][] = $target_id;
      }
      elseif (in_array($target_id, $sandbox['division_or_service_unit_nids'])) {
        $destination['field_division_or_service_unit'][] = $target_id;
      }
    }

    foreach ($destination as $dest_field => $target_ids) {
      foreach ($target_ids as $target_id) {
        if (!in_array($target_id, array_column($node->$dest_field->getValue(), 'target_id'))) {
          $should_save = TRUE;
          $node->$dest_field->appendItem(['target_id' => $target_id]);
        }
      }
    }

    if ($should_save) {
      $node->save();
    }
    $sandbox['current']++;
  }

  $sandbox['#finished'] = min(($sandbox['current'] / $sandbox['total']), 1);
}

/**
 * Returns a list of Organizational Units tagged as departments.
 *
 * @return array
 *   Entity ids
 */
function raleigh_site_get_departments() {
  $storage = \Drupal::entityTypeManager()->getStorage('node');

  // 66 => Department
  // 766 => Department Unit
  $department_org_unit_types = [
    66,
    766,
  ];

  $query = $storage->getQuery()
    ->condition('type', 'organizational_unit')
    ->condition('field_organizational_unit_type', $department_org_unit_types, 'IN')
    ->accessCheck(FALSE);
  $nids = $query->execute();

  return $nids;
}

/**
 * Returns a list of Organizational Units tagged as divisions or service units.
 *
 * @return array
 *   Entity ids
 */
function raleigh_site_get_division_or_service_units() {
  $storage = \Drupal::entityTypeManager()->getStorage('node');

  // 76 => Service Unit
  // 71 -> Offices
  $department_org_unit_types = [
    76,
    71,
  ];

  $query = $storage->getQuery()
    ->condition('type', 'organizational_unit')
    ->condition('field_organizational_unit_type', $department_org_unit_types, 'IN')
    ->accessCheck(FALSE);
  $nids = $query->execute();

  return $nids;
}

/**
 * Migrate Alert field_organizational_unit > field_department.
 */
function raleigh_site_post_update_migrate_alert_department(&$sandbox) {
  raleigh_site_copy_org_unit_values($sandbox, 'alert', 'field_organizational_unit');
}

/**
 * Migrate Service field_lead_organizational_unit > field_department.
 */
function raleigh_site_post_update_migrate_service_department(&$sandbox) {
  raleigh_site_copy_field_values($sandbox, 'service', 'field_lead_organizational_unit', 'field_department');
}

/**
 * Migrate Service field_organizational_unit > field_division_or_service_unit.
 */
function raleigh_site_post_update_migrate_service_division(&$sandbox) {
  raleigh_site_copy_field_values($sandbox, 'service', 'field_organizational_unit', 'field_division_or_service_unit');
}

/**
 * Migrate Event field_organizational_unit > field_department.
 */
function raleigh_site_post_update_migrate_event_department(&$sandbox) {
  raleigh_site_copy_org_unit_values($sandbox, 'event', 'field_organizational_unit');
}

/**
 * Migrate News field_organizational_unit > field_department.
 */
function raleigh_site_post_update_migrate_news_department(&$sandbox) {
  raleigh_site_copy_org_unit_values($sandbox, 'news', 'field_organizational_unit');
}

/**
 * Migrate Project field_responsible_department > field_department.
 */
function raleigh_site_post_update_migrate_project_department(&$sandbox) {
  raleigh_site_copy_field_values($sandbox, 'project', 'field_responsible_department', 'field_department');
}

/**
 * Migrate Project field_service_unit > field_division_or_service_unit.
 */
function raleigh_site_post_update_migrate_project_division(&$sandbox) {
  raleigh_site_copy_field_values($sandbox, 'project', 'field_service_unit', 'field_division_or_service_unit');
}

/**
 * Migrate Status Alert field_service_unit > field_division_or_service_unit.
 */
function raleigh_site_post_update_migrate_status_alert_division(&$sandbox) {
  raleigh_site_copy_field_values($sandbox, 'status_alert', 'field_service_unit', 'field_division_or_service_unit');
}

/**
 * Create default service type taxonomy terms.
 */
function raleigh_site_post_update_populate_service_type_vocabulary() {
  $terms = [
    'Service',
    'Program',
    'Initiative',
    'Grant',
    'Plan',
    'Education',
    'Permits',
  ];

  // Loop through the terms and create them.
  foreach ($terms as $name) {
    $term = Term::create([
      'name' => $name,
      'vid' => 'service_type',
      'description' => [
        'value' => '',
        'format' => 'basic_html',
      ],
    ]);
    $term->save();
  }

  // Clear the cache for the taxonomy terms.
  \Drupal::entityTypeManager()->getStorage('taxonomy_term')->resetCache();
}

/**
 * Create default support type taxonomy terms.
 */
function raleigh_site_post_update_populate_support_type_vocabulary() {
  $terms = [
    'FAQ',
    'Process',
    'How to',
    'Resources',
    'Related',
  ];

  // Loop through the terms and create them.
  foreach ($terms as $name) {
    $term = Term::create([
      'name' => $name,
      'vid' => 'support_type',
      'description' => [
        'value' => '',
        'format' => 'basic_html',
      ],
    ]);
    $term->save();
  }

  // Clear the cache for the taxonomy terms.
  \Drupal::entityTypeManager()->getStorage('taxonomy_term')->resetCache();
}


/**
 * Create default topic_event type taxonomy terms.
 */
function raleigh_site_post_update_populate_topic_event_type_vocabulary() {
  $terms = [
    'Training & resources',
    'Public affairs, annual meetings & expos',
    'Grant & funding application dates',
    'Vendor or foot traffic opportunities',
    'Networking events',
  ];

  // Loop through the terms and create them.
  foreach ($terms as $name) {
    $term = Term::create([
      'name' => $name,
      'vid' => 'topic_event_type',
      'description' => [
        'value' => '',
        'format' => 'basic_html',
      ],
    ]);
    $term->save();
  }

  // Clear the cache for the taxonomy terms.
  \Drupal::entityTypeManager()->getStorage('taxonomy_term')->resetCache();
}

/**
 * Set default values of field_social_links on certain nodes.
 */
function raleigh_site_post_update_populate_social_links(&$sandbox) {
  $storage = \Drupal::entityTypeManager()->getStorage('node');
  $bundle = 'service_core';
  $field = 'field_social_links';

  // Initialize some variables during the first pass through.
  if (!isset($sandbox['total'])) {
    $query = $storage->getQuery()
      ->condition('type', $bundle)
      ->notexists('field_social_links.platform_values')
      ->accessCheck(FALSE);
    $nids = $query->execute();
    $sandbox['total'] = count($nids);
    $sandbox['ids'] = array_chunk($nids, 20);
    $sandbox['current'] = 0;
  }

  if ($sandbox['total'] == 0) {
    $sandbox['#finished'] = 1;
    return;
  }

  // Default social link values
  $default = [
    'facebook' => [
      'value' => 'raleighgov',
    ],
    'instagram' => [
      'value' => 'raleighgov',
    ],
    'linkedin' => [
      'value' => 'company/city-of-raleigh',
    ],
    'twitter' => [
      'value' => 'raleighgov',
    ],
    'youtube' => [
      'value' => '@cityofraleigh/videos',
    ],
  ];

  // There are currently a few core services with custom social links.
  // We want to preserve those.
  $core_services = [
    // Stormwater
    '56656' => [
      'facebook' => [
        'value' => 'RaleighWater',
      ],
      'twitter' => [
        'value' => 'Raleigh_Water',
      ],
    ],
    // Planning
    '211' => [
      'facebook' => [
        'value' => 'RaleighPlanning',
      ],
      'instagram' => [
        'value' => 'raleighplanning',
      ],
      'twitter' => [
        'value' => 'RaleighPlanning',
      ],
    ],
    // Permits
    '181' => [
      'facebook' => [
        'value' => 'RaleighPermits',
      ],
      'instagram' => [
        'value' => 'raleighpermits',
      ],
      'twitter' => [
        'value' => 'RaleighPermits',
      ],
    ],
    // Arts
    '151' => [
      'facebook' => [
        'value' => 'OfficeOfRaleighArts',
      ],
      'instagram' => [
        'value' => 'raleigh_arts',
      ],
      'twitter' => [
        'value' => 'raleigharts',
      ],
    ],
    // Water and Sewer
    '91' => [
      'facebook' => [
        'value' => 'RaleighWater',
      ],
      'twitter' => [
        'value' => 'raleigh_water',
      ],
    ],
    // Parks
    '41' => [
      'facebook' => [
        'value' => 'RaleighParks',
      ],
      'instagram' => [
        'value' => 'raleighparks',
      ],
      'twitter' => [
        'value' => 'raleighparks',
      ],
    ],
  ];

  $nids = array_shift($sandbox['ids']);
  $nodes = $storage->loadMultiple($nids);

  // Loop through the core services and set the default values.
  /* @var $node \Drupal\node\NodeInterface $node */
  foreach ($nodes as $node) {
    $nid = $node->id();
    $platform_values = $default;

    // Override defaults if needed.
    if (!empty($core_services[$nid])) {
      $platform_values = array_merge($platform_values, $core_services[$nid]);
    }

    // $should_save = TRUE;
    $node->$field->appendItem([
      'platform_values' => $platform_values,
    ]);
    $node->save();
    $sandbox['current']++;
  }

  $sandbox['#finished'] = min(($sandbox['current'] / $sandbox['total']), 1);
}

/**
 * Disables the menu item Mision & Vision link in the footer menu.
 */
function raleigh_site_post_update_disable_mission_vision_footer_link() {
  // Load the menu link by its id.
  $menu_item_id = 156;
  
  /** @var \Drupal\menu_link_content\Entity\MenuLinkContent $menu_link */
  $menu_link = \Drupal::entityTypeManager()->getStorage('menu_link_content')->load($menu_item_id);

  // Check if the menu link exists.
  if ($menu_link) {
    // Disable the menu link.
    $menu_link->set('enabled', FALSE);
    $menu_link->save();
  }
  else {
    // If the menu link does not exist, log a warning.
    \Drupal::logger('raleigh_site')->warning('Menu link with id ' . $menu_item_id . ' does not exist.');
  }
}
