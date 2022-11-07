<?php

$env = !empty($_ENV['PANTHEON_ENVIRONMENT']) ? '-' . $_ENV['PANTHEON_ENVIRONMENT'] : '';

$config = [

    // This is a authentication source which handles admin authentication.
    'admin' => [
        // The default is to use core:AdminPassword, but it can be replaced with
        // any authentication source.

        'core:AdminPassword',
    ],


    // An authentication source which can authenticate against both SAML 2.0
    // and Shibboleth 1.3 IdPs.
    'default-sp' => [
        'saml:SP',

        // The entity ID of this SP.
        // Can be NULL/unset, in which case an entity ID is generated based on the metadata URL.
        'entityID' => null,

        // The entity ID of the IdP this SP should contact.
        // Can be NULL/unset, in which case the user will be shown a list of available IdPs.
        'idp' => 'https://sts.windows.net/f03ae146-d945-4924-95c0-7b661c30ddbb/',

        // The URL to the discovery service.
        // Can be NULL/unset, in which case a builtin discovery service will be used.
        'discoURL' => null,

        'privatekey' => 'saml.pem',
        'certificate' => 'saml.crt',
        'signature.algorithm' => 'http://www.w3.org/2001/04/xmldsig-more#rsa-sha256',
        'NameIDPolicy'         => null,
       'redirect.sign'        => true,
       'assertion.encryption' => false,
       'sign.logout'          => true,

        /*
         * The attributes parameter must contain an array of desired attributes by the SP.
         * The attributes can be expressed as an array of names or as an associative array
         * in the form of 'friendlyName' => 'name'. This feature requires 'name' to be set.
         * The metadata will then be created as follows:
         * <md:RequestedAttribute FriendlyName="friendlyName" Name="name" />
         */
        /*
        'name' => [
            'en' => 'A service',
            'no' => 'En tjeneste',
        ],

        'attributes' => [
            'attrname' => 'urn:oid:x.x.x.x',
        ],
        'attributes.required' => [
            'urn:oid:x.x.x.x',
        ],
        */
    ],

    'cor-sp' => [
        'saml:SP',

        // You can get this from ADFS Federation file
       // Contact your ADFS administrator
       // to obtain this information.
       'entityID'             => null,
       'idp'                  => 'https://sts.windows.net/f03ae146-d945-4924-95c0-7b661c30ddbb/',
       'NameIDPolicy'         => null,
       'redirect.sign'        => true,
       'assertion.encryption' => false,
       'sign.logout'          => true,


        // 'privatekey' => '/mnt/www/html/raleighncportaldev/simplesamlphp-1.17.2/cert/saml.pem',
        // 'certificate' => '/mnt/www/html/raleighncportaldev/simplesamlphp-1.17.2/cert/saml.crt',
        'privatekey' => 'saml.pem',
        'certificate' => 'saml.crt',

        'signature.algorithm' => 'http://www.w3.org/2001/04/xmldsig-more#rsa-sha256',

        // The entity ID of this SP.
        // Can be NULL/unset, in which case an entity ID is generated based on the metadata URL.
        // 'entityID' => null,

        // // The entity ID of the IdP this SP should contact.
        // // Can be NULL/unset, in which case the user will be shown a list of available IdPs.
        // 'idp' => null,

        // The URL to the discovery service.
        // Can be NULL/unset, in which case a builtin discovery service will be used.
        'discoURL' => null,

        // 'sign.logout' => TRUE,

        // 'redirect.sign' => TRUE,

        // 'assertion.encryption' => TRUE,

        /*
         * The attributes parameter must contain an array of desired attributes by the SP.
         * The attributes can be expressed as an array of names or as an associative array
         * in the form of 'friendlyName' => 'name'. This feature requires 'name' to be set.
         * The metadata will then be created as follows:
         * <md:RequestedAttribute FriendlyName="friendlyName" Name="name" />
         */
        /*
        'name' => [
            'en' => 'A service',
            'no' => 'En tjeneste',
        ],

        'attributes' => [
            'attrname' => 'urn:oid:x.x.x.x',
        ],
        'attributes.required' => [
            'urn:oid:x.x.x.x',
        ],
        */
    ],

    'cor-sp-prod' => [
        'saml:SP',

        // You can get this from ADFS Federation file
       // Contact your ADFS administrator
       // to obtain this information.
       'entityID'             => null,
       'idp'                  => 'https://sts.windows.net/f03ae146-d945-4924-95c0-7b661c30ddbb/',
       'NameIDPolicy'         => null,
       'redirect.sign'        => true,
       'assertion.encryption' => false,
       'sign.logout'          => true,


       'privatekey' => 'saml.pem',
       'certificate' => 'saml.crt',
        //'privatekey' => '/code/simplesamlphp-1.17.2/cert/saml.pem',
        //'certificate' => '/code/simplesamlphp-1.17.2/cert/saml.crt',
        'signature.algorithm' => 'http://www.w3.org/2001/04/xmldsig-more#rsa-sha256',

        // The entity ID of this SP.
        // Can be NULL/unset, in which case an entity ID is generated based on the metadata URL.
        // 'entityID' => null,

        // // The entity ID of the IdP this SP should contact.
        // // Can be NULL/unset, in which case the user will be shown a list of available IdPs.
        // 'idp' => null,

        // The URL to the discovery service.
        // Can be NULL/unset, in which case a builtin discovery service will be used.
        'discoURL' => null,

        // 'sign.logout' => TRUE,

        // 'redirect.sign' => TRUE,

        // 'assertion.encryption' => TRUE,

        /*
         * The attributes parameter must contain an array of desired attributes by the SP.
         * The attributes can be expressed as an array of names or as an associative array
         * in the form of 'friendlyName' => 'name'. This feature requires 'name' to be set.
         * The metadata will then be created as follows:
         * <md:RequestedAttribute FriendlyName="friendlyName" Name="name" />
         */
        /*
        'name' => [
            'en' => 'A service',
            'no' => 'En tjeneste',
        ],

        'attributes' => [
            'attrname' => 'urn:oid:x.x.x.x',
        ],
        'attributes.required' => [
            'urn:oid:x.x.x.x',
        ],
        */
    ],
    'cor-sp-raleighnc' => [
        'saml:SP',

        // You can get this from ADFS Federation file
       // Contact your ADFS administrator
       // to obtain this information.
       'entityID'             => null,
       'idp'                  => 'https://sts.windows.net/f03ae146-d945-4924-95c0-7b661c30ddbb/',
       'NameIDPolicy'         => null,
       'redirect.sign'        => true,
       'assertion.encryption' => false,
       'sign.logout'          => true,


       'privatekey' => 'saml.pem',
       'certificate' => 'saml.crt',
        //'privatekey' => '/code/simplesamlphp-1.17.2/cert/saml.pem',
        //'certificate' => '/code/simplesamlphp-1.17.2/cert/saml.crt',
        'signature.algorithm' => 'http://www.w3.org/2001/04/xmldsig-more#rsa-sha256',

        // The entity ID of this SP.
        // Can be NULL/unset, in which case an entity ID is generated based on the metadata URL.
        // 'entityID' => null,

        // // The entity ID of the IdP this SP should contact.
        // // Can be NULL/unset, in which case the user will be shown a list of available IdPs.
        // 'idp' => null,

        // The URL to the discovery service.
        // Can be NULL/unset, in which case a builtin discovery service will be used.
        'discoURL' => null,

        // 'sign.logout' => TRUE,

        // 'redirect.sign' => TRUE,

        // 'assertion.encryption' => TRUE,

        /*
         * The attributes parameter must contain an array of desired attributes by the SP.
         * The attributes can be expressed as an array of names or as an associative array
         * in the form of 'friendlyName' => 'name'. This feature requires 'name' to be set.
         * The metadata will then be created as follows:
         * <md:RequestedAttribute FriendlyName="friendlyName" Name="name" />
         */
        /*
        'name' => [
            'en' => 'A service',
            'no' => 'En tjeneste',
        ],

        'attributes' => [
            'attrname' => 'urn:oid:x.x.x.x',
        ],
        'attributes.required' => [
            'urn:oid:x.x.x.x',
        ],
        */
    ],

    'cor-sp-dev' => [
        'saml:SP',

        // You can get this from ADFS Federation file
       // Contact your ADFS administrator
       // to obtain this information.
       'entityID'             => null,
       'idp'                  => 'https://sts.windows.net/f03ae146-d945-4924-95c0-7b661c30ddbb/',
       'NameIDPolicy'         => null,
       'redirect.sign'        => true,
       'assertion.encryption' => false,
       'sign.logout'          => true,


        'privatekey' => '/code/simplesamlphp-1.17.2/cert/saml.pem',
        'certificate' => '/code/simplesamlphp-1.17.2/cert/saml.crt',
        'signature.algorithm' => 'http://www.w3.org/2001/04/xmldsig-more#rsa-sha256',

        // The entity ID of this SP.
        // Can be NULL/unset, in which case an entity ID is generated based on the metadata URL.
        // 'entityID' => null,

        // // The entity ID of the IdP this SP should contact.
        // // Can be NULL/unset, in which case the user will be shown a list of available IdPs.
        // 'idp' => null,

        // The URL to the discovery service.
        // Can be NULL/unset, in which case a builtin discovery service will be used.
        'discoURL' => null,

        // 'sign.logout' => TRUE,

        // 'redirect.sign' => TRUE,

        // 'assertion.encryption' => TRUE,

        /*
         * The attributes parameter must contain an array of desired attributes by the SP.
         * The attributes can be expressed as an array of names or as an associative array
         * in the form of 'friendlyName' => 'name'. This feature requires 'name' to be set.
         * The metadata will then be created as follows:
         * <md:RequestedAttribute FriendlyName="friendlyName" Name="name" />
         */
        /*
        'name' => [
            'en' => 'A service',
            'no' => 'En tjeneste',
        ],

        'attributes' => [
            'attrname' => 'urn:oid:x.x.x.x',
        ],
        'attributes.required' => [
            'urn:oid:x.x.x.x',
        ],
        */
    ],  
];
