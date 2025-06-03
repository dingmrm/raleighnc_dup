<?php

if (isset($_SERVER['PANTHEON_ENVIRONMENT']) && $_SERVER['PANTHEON_ENVIRONMENT'] !== 'live') {
	if ($_SERVER['HTTP_HOST'] == 'dev-raleighnc.pantheonsite.io' ) {
    header('HTTP/1.0 301 Moved Permanently');
    header('Location: https://beta-dev.raleighnc.gov' . $_SERVER['REQUEST_URI']);
	} else if ($_SERVER['HTTP_HOST'] == 'test-raleighnc.pantheonsite.io' ) {
		header('Location: https://beta-test.raleighnc.gov' . $_SERVER['REQUEST_URI'], true, 307);
		exit();
	} else if ($_SERVER['HTTP_HOST'] == 'staging-raleighnc.pantheonsite.io' ) {
		header('Location: https://staging.raleighnc.gov' . $_SERVER['REQUEST_URI'], true, 307);
		exit();
	}
}

/*
 * Ignore certain module configurations
 */
$settings['config_exclude_modules'] = [
  'devel',
  'stage_file_proxy'
];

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

$redirect_targets = array(
  'parks.raleighnc.gov' => 'raleighnc.gov/parks',
  'raleighpd.org' => 'raleighnc.gov/police',
  'awa.raleighnc.gov' => 'raleighnc.gov/awa',
  'budget.raleighnc.gov' => 'raleighnc.gov/budget-and-management-services',
  'raleigh4u.com' => 'raleighnc.gov/business',
  'affordablehousing.raleighnc.gov' => 'raleighnc.gov/affordable-housing',
  'ecp.raleighnc.gov' => 'raleighnc.gov/services/housing/east-college-park',
  'hillsboroughst.raleighnc.gov' => 'raleighnc.gov/hillsborough-street',
  'walkraleigh.org' => 'raleighnc.gov/walk-raleigh',
  'engage.raleighnc.gov' => 'publicinput.com/hub/1',
  'energov.raleighnc.gov' => 'raleighnc-energov.tylerhost.net/Apps/EnerGovShell/#/menu/user',
  'permitportal.raleighnc.gov' => 'raleighnc-energovpub.tylerhost.net/apps/selfservice',
  'onlinedevcenter.raleighnc.gov' => 'permitportal.raleighnc.gov',
  'jobs.raleighnc.gov' => 'www.governmentjobs.com/careers/raleighnc',
  'strategicplan.raleighnc.gov' => 'strategic-plan-ral.opendata.arcgis.com',
);

if ( (isset($redirect_targets[ $_SERVER['HTTP_HOST'] ] ) ) && (php_sapi_name() != "cli") ) {
  header('HTTP/1.0 301 Moved Permanently');
  header('Location: https://'. $redirect_targets[ $_SERVER['HTTP_HOST'] ]);

  if (extension_loaded('newrelic')) {
    newrelic_name_transaction("redirect");
  }
  exit();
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
 * Set automated cron to run every 5 minutes.
 * Do no trust autmoated cron settings.
 * This will run all queue workers and cron hooks.
 */
 $config['automated_cron.settings']['interval'] = 300;


$settings['config_exclude_modules'] = [
  'devel',
  'devel_generate',
  'stage_file_proxy',
];
/**
 * If there is a local settings file, then include it
 */
$local_settings = __DIR__ . "/settings.local.php";
if (file_exists($local_settings)) {
  include $local_settings;
}

// Automatically generated include for settings managed by ddev.
$ddev_settings = dirname(__FILE__) . '/settings.ddev.php';
if (getenv('IS_DDEV_PROJECT') == 'true' && is_readable($ddev_settings)) {
  require $ddev_settings;
}

// Setting maintenance theme incase of failure
$settings['maintenance_theme'] = 'cityofraleigh_maintenance';


// Configure the samlauth entity_id for each environment
if( isset( $_ENV[ 'PANTHEON_ENVIRONMENT' ] ) ) {
  switch( $_ENV[ 'PANTHEON_ENVIRONMENT' ] ) {
    case 'qa':
      $config[ 'samlauth.authentication' ][ 'sp_entity_id' ] = 'https://qa.raleighnc.gov/saml/cor-raleighnc-qa';
      $config[ 'samlauth.authentication' ][ 'idp_certs' ][] = 'file:../private/saml/cert/x509/qa.crt';
      break;
    case 'dev':
      $config[ 'samlauth.authentication' ][ 'sp_entity_id' ] = 'https://beta-dev.raleighnc.gov/saml/cor-raleighnc-dev';
      $config[ 'samlauth.authentication' ][ 'idp_certs' ][] = 'file:../private/saml/cert/x509/dev.crt';
      break;
    case 'test':
      $config[ 'samlauth.authentication' ][ 'sp_entity_id' ] = 'https://beta-test.raleighnc.gov/saml/cor-raleighnc-test';
      $config[ 'samlauth.authentication' ][ 'idp_certs' ][] = 'file:../private/saml/cert/x509/test.crt';
      break;
    case 'live':
      $config[ 'samlauth.authentication' ][ 'sp_entity_id' ] = 'https://raleighnc.gov/saml/cor-raleighnc-prod';
      $config[ 'samlauth.authentication' ][ 'idp_certs' ][] = 'file:../private/saml/cert/x509/prod.crt';
      break;
  }
}
