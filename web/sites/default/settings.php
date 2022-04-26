<?php

/**
 * Load services definition file.
 */
$settings['container_yamls'][] = __DIR__ . '/services.yml';

/**
 * Include the Pantheon-specific settings file.
 *
 * n.b. The settings.pantheon.php file makes some changes
 *      that affect all envrionments that this site
 *      exists in.  Always include this file, even in
 *      a local development environment, to insure that
 *      the site settings remain consistent.
 */
include __DIR__ . "/settings.pantheon.php";

$settings['hash_salt'] = file_get_contents(dirname(DRUPAL_ROOT) . '/salt.txt');
$settings['simplesamlphp_dir'] = 'simplesamlphp';

/**
 * Define the configuration directory.
 */
$settings['config_sync_directory'] = dirname(DRUPAL_ROOT) . '/config/default';

if (empty($_ENV['PANTHEON_ENVIRONMENT']) || $_ENV['PANTHEON_ENVIRONMENT'] !== 'live') {
  $settings['reroute_email.settings.mapping.enable'] = TRUE;
}
else {
  $settings['reroute_email.settings.mapping.enable'] = FALSE;
}

/**
 * If there is a Pantheon site settings file, then include it
 *
 * Includes Pantheon site-specific configs and Redis cache configuration.
 */
$site_settings = __DIR__ . "/settings.site.php";
if (file_exists($site_settings)) {
  include $site_settings;
}

/**
 * If there is a local settings file, then include it
 */
$local_settings = __DIR__ . "/settings.local.php";
if (file_exists($local_settings)) {
  include $local_settings;
}
