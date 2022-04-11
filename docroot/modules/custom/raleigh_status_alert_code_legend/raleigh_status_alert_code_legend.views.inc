<?php
/**
 * @file
 * Provide views data for our custom raleigh_status_alert_code_legend.
 */

/**
 * Implements hook_views_data().
 */
function raleigh_status_alert_code_legend_views_data() {

  $data['views']['code_legend_view_area'] = array(
    'title' => t('Code legend view area'),
    'help' => t('Provide view area to display code legend.'),
    'area' => array(
      'id' => 'code_legend_view_area',
    ),
  );

  return $data;
}

?>
