<?php

$env = !empty($_ENV['PANTHEON_ENVIRONMENT']) ? '-' . $_ENV['PANTHEON_ENVIRONMENT'] : '';

$config = [

    // This is a authentication source which handles admin authentication.
    'admin' => [
        // The default is to use core:AdminPassword, but it can be replaced with
        // any authentication source.

        'core:AdminPassword',
    ],

	// Development (https://beta-dev.raleighnc.gov)
    'cor-sp' => [
		'saml:SP',
		'entityID'             => null,
		'idp'                  => 'https://sts.windows.net/f03ae146-d945-4924-95c0-7b661c30ddbb/',
		'NameIDPolicy'         => null,
		'redirect.sign'        => true,
		'assertion.encryption' => false,
		'sign.logout'          => true,
		'privatekey' => 'saml.pem',
		'certificate' => 'saml.crt',
		'signature.algorithm' => 'http://www.w3.org/2001/04/xmldsig-more#rsa-sha256',
		'discoURL' => null,
	 ],

	 // Development (https://beta-dev.raleighnc.gov)
	 'cor-sp' => [
		'saml:SP',
		'entityID'             => null,
		'idp'                  => 'https://sts.windows.net/f03ae146-d945-4924-95c0-7b661c30ddbb/',
		'NameIDPolicy'         => null,
		'redirect.sign'        => true,
		'assertion.encryption' => false,
		'sign.logout'          => true,
		'privatekey' => 'saml.pem',
		'certificate' => 'saml.crt',
		'signature.algorithm' => 'http://www.w3.org/2001/04/xmldsig-more#rsa-sha256',
		'discoURL' => null,
	 ],

	// Test (https://beta-test.raleighnc.gov)
    'cor-sp-test' => [
		'saml:SP',
		'entityID'             => null,
		'idp'                  => 'https://sts.windows.net/f03ae146-d945-4924-95c0-7b661c30ddbb/',
		'NameIDPolicy'         => null,
		'redirect.sign'        => true,
		'assertion.encryption' => false,
		'sign.logout'          => true,
		'privatekey' => 'saml.pem',
		'certificate' => 'saml.crt',
		'signature.algorithm' => 'http://www.w3.org/2001/04/xmldsig-more#rsa-sha256',
		'discoURL' => null,
	 ],

	// Production (https://raleighnc.gov)
    'cor-sp-raleighnc' => [
       'saml:SP',
       'entityID'             => null,
       'idp'                  => 'https://sts.windows.net/f03ae146-d945-4924-95c0-7b661c30ddbb/',
       'NameIDPolicy'         => null,
       'redirect.sign'        => true,
       'assertion.encryption' => false,
       'sign.logout'          => true,
       'privatekey' => 'saml.pem',
       'certificate' => 'saml.crt',
       'signature.algorithm' => 'http://www.w3.org/2001/04/xmldsig-more#rsa-sha256',
       'discoURL' => null,
    ],

	// Staging (https://staging.raleighnc.gov)
    'cor-sp-staging' => [
		'saml:SP',
		'entityID'             => null,
		'idp'                  => 'https://sts.windows.net/f03ae146-d945-4924-95c0-7b661c30ddbb/',
		'NameIDPolicy'         => null,
		'redirect.sign'        => true,
		'assertion.encryption' => false,
		'sign.logout'          => true,
		'privatekey' => 'saml.pem',
		'certificate' => 'saml.crt',
		'signature.algorithm' => 'http://www.w3.org/2001/04/xmldsig-more#rsa-sha256',
		'discoURL' => null,
	 ],

	// D10 (https://d10ready-raleighnc.pantheonsite.io)
    'cor-sp-upgrade' => [
		'saml:SP',
		'entityID'             => null,
		'idp'                  => 'https://sts.windows.net/f03ae146-d945-4924-95c0-7b661c30ddbb/',
		'NameIDPolicy'         => null,
		'redirect.sign'        => true,
		'assertion.encryption' => false,
		'sign.logout'          => true,
		'privatekey' => 'saml.pem',
		'certificate' => 'saml.crt',
		'signature.algorithm' => 'http://www.w3.org/2001/04/xmldsig-more#rsa-sha256',
		'discoURL' => null,
	 ],
];
