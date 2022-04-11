<?php
/**
 * @file
 * Provide views data for our custom raleigh_views.
 */

/**
 * Implements hook_views_data().
 */
function raleigh_views_views_data() {

  $data['views']['code_legend_view_area'] = [
    'title' => t('Code legend view area'),
    'help' => t('Provide view area to display code legend.'),
    'area' => [
      'id' => 'code_legend_view_area',
    ],
  ];

  return $data;
}
