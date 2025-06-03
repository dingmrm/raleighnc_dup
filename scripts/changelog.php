<?php

// Require the autoloader created by Composer.
require __DIR__ . '/../vendor/autoload.php';

use GuzzleHttp\Client;
use GuzzleHttp\Cookie\CookieJar;
use Firebase\JWT\JWT;
use Firebase\JWT\Key;

// Set the base URL for Corecon
$drupalBaseURL = 'https://live-corecon.pantheonsite.io';

// Set up the secret for our One Time Password
$secret = '!cowulu@h{40S6f_C5h4@]md2Q\5hz6|\ML;8$5wpBZ4y&./&_';

// Set up a timestamp for the OTP
$timestamp = time();

// Indicate the endpoint this OTP is for
$endpoint = 'corecon.raleighnc.gov';

// Create the string to sign
$stringToSign = $endpoint . '|' . $timestamp;

// Create the HMAC hash
$requestSignature = [
    'token' => hash_hmac('sha256', $stringToSign, $secret),
    'timestamp' => $timestamp,
    'endpoint' => $endpoint,
];

// Loop through the arguments to remove any extra quotes
foreach( $argv as $key => $arg ) {

    // Check if the argument is a string
    if( is_string( $arg ) ) {

        // Remove any extra quotes
        $argv[ $key ] = str_replace( '"', '', $arg );
    }
}

// Get the milestone from the command line arguments
$milestone = $argv[ 1 ];

// Set up the GitHub App credentials
$appId = 'Iv23li5efDjrqP1fzr2u'; // Your GitHub App ID
$privateKeyPath = 'private/certs/github-internal-updates.pem'; // Path to your private key file

// Build the JWT payload
$payload = [
    "iat" => time() - 60,           // Github recommends giving a 60 second leeway
    "exp" => time() + (10 * 60),    // Expiration time (max 10 minutes)
    "iss" => $appId                 // App Identifier
];

// Read the private key
$privateKey = file_get_contents($privateKeyPath);

// Generate the JWT token
$jwt = \Firebase\JWT\JWT::encode($payload, $privateKey, 'RS256');

// === Initialize Guzzle client ===
$client = new Client([
    'base_uri' => 'https://api.github.com',
    'headers' => [
        'Authorization' => "Bearer $jwt",
        'Accept'        => 'application/vnd.github+json',
        'User-Agent'    => 'My-GitHub-App',
    ],
]);

// Get app installations for the CORaleigh organization
$response = $client->get('/app/installations');

// Decode the response
$installations = json_decode($response->getBody(), true);

// Create a place to hold the installation ID for our app
$accessTokenURL = null;

// Loop through the installations
foreach( $installations as $installation ) {

    // Find the installation for the changelog script bot
    if( $installation[ 'client_id' ] == $appId ) {

        // Get the installation ID
        $accessTokenURL = $installation[ 'access_tokens_url' ];

        // Break out of the foreach
        break;
    }
}

// Initialize Guzzle client
$client = new \GuzzleHttp\Client(['verify' => false]);

// Get an access token for the installation
$tokenRequest = $client->request( 'POST', $accessTokenURL, [ 
    'headers' => [
        'Authorization' => 'Bearer ' . $jwt,
    ],
]);

// Decode the token response
$tokenRequest = json_decode( $tokenRequest->getBody() );

// Get the access token
$accessToken = $tokenRequest->token;

// Get the milestone
$milestoneRequest = $client->request( 'GET', 'https://api.github.com/repos/' . $argv[ 3 ] . "/" . $argv[ 2 ] . '/' . 'milestones/' . $milestone, [ 
    'headers' => [
        'Authorization' => 'Bearer ' . $accessToken,
    ],
]);

// Decode the response
$milestoneResult = json_decode( $milestoneRequest->getBody() );

// Get the milestone due date
$dueDate = $milestoneResult->due_on;

// Create a new DateTime object
$date = new DateTime( $dueDate, new DateTimeZone( 'UTC' ) );

// The Due Date is set to be midnight of the "next" day so remove a day
$date->modify( '-1 day' );

// Generate the sprint taxononomy term
$sprintTerm = $date->format( 'Y F' );

// Set the deployment Date
$deploymentDate = $date->format('Y-m-d\TH:i:sP');

// Pull out the repo from the milestone url
$repository = preg_match( '#^https://api\.github\.com/repos/[^/]+/([^/]+)#', $milestoneResult->url, $matches );

// Assign the actual match to our repo variable
$repositorySlug = $matches[1];

// Reset the repository variable
$repository = null;

switch( $repositorySlug ) {
    case 'raleighnc':
        $repository = 'raleighnc.gov';
        break;
    case 'udo':
        $repository = 'udo.raleighnc.gov';
        break;
    case 'corecon':
        $repository = 'corecon.raleighnc.gov';
        break;
    default:
        $repository = 'Unknown Site';
}

// Set up the taxonomy vocabularies
$vocabularies = get_taxonomy( $drupalBaseURL, $requestSignature );

// Get issues in the triggering milestone
$issueRequest = $client->request( 'GET', 'https://api.github.com/repos/CORaleigh/' . $repositorySlug . '/issues?milestone=' . $milestone . '&state=all', [ 
    'headers' => [
        'Authorization' => 'Bearer ' . $accessToken,
    ],
]);

// Decode the response
$issues = json_decode( $issueRequest->getBody() );

// Loop through the issues
foreach( $issues as $issue ) {

    // Assume the ticket number is null
    $ticket = null;

    // Check if the ticket is in the title
    if( strpos( $issue->title, 'COR-' ) !== false ) {

        // Get the ticket number from the title
        preg_match( '/COR-(\d+)/i', $issue->title, $matches );

        // Assign the ticket number to the variable
        $ticket = $matches[1];

    // Ticket number was not in the title
    } else {

        // Check if the issue has labels to look for the ticket number
        if( count( $issue->labels ) > 0 ) {

            // Loop through the labels
            foreach( $issue->labels as $key => $label ) {

                // Check if the label is a ticket
                if( strpos( $label->name, 'COR-' ) !== false ) {

                    // Get the ticket number from the label
                    preg_match( '/COR-(\d+)/i', $label->name, $matches );

                    // Assign the ticket number to the variable
                    $ticket = $matches[1];
                }
            }
        }
    }

    // Remove the ticket number from the title
    $ticketTitle = trim( preg_replace( '/COR-\d+: /i', '', $issue->title ) );

    // Assume the category term is general update
    $categoryTerm = 'General Update';

    // Loop through the labels
    foreach( $issue->labels as $label ) {

        // Ensure the label is a not ticket number
        if( strpos( $label->name, 'COR-' ) === false ) {

            // Set the category term to the label name
            $categoryTerm = ucwords( $label->name );
        }
    }

    // Ensure we have collected all the data for our Drupal request
    if( $repository !== null && $categoryTerm != null && $sprintTerm != null && $ticket != null && is_numeric( $ticket ) && $ticketTitle != null ) {

        // Call the function to create the Drupal REST API 
        create_internal_update( $drupalBaseURL, $vocabularies, $repository, $categoryTerm, $sprintTerm, $ticket, $ticketTitle, $deploymentDate, $milestone, $requestSignature );
    } 
}



function get_taxonomy( $drupalBaseURL, $signature ) {

    // Create a cookie jar to maintain session cookies
    $cookieJar = new CookieJar();

    // Set up the Drupal REST API credentials
    $drupalClient = new Client([
        'base_uri' => $drupalBaseURL,
        'cookies' => $cookieJar,
    ]);

    // Login using cookie-based authentication
    $response = $drupalClient->post('/user/login?_format=json&token=' . $signature[ 'token' ] . '&timestamp=' . $signature[ 'timestamp' ] . '&endpoint=' . $signature[ 'endpoint' ], [
        'json' => [
            'name' => 'Internal Updates Bot',
            'pass' => '^7R#+"dOT)0;6@M£LYh-f^b,liO:H(KbNb8]cL-6GA_9al2ix7',
        ]
    ]);

    // Get the result of the api export view
    $taxonomyTermsResponse = $drupalClient->get( 'api/internal-updates/terms?token=' . $signature[ 'token' ] . '&timestamp=' . $signature[ 'timestamp' ] . '&endpoint=' . $signature[ 'endpoint' ] );
    
    // Parse the response
    $taxonomyTerms = json_decode( $taxonomyTermsResponse->getBody() );

    // Set up an array to hold the taxonomy terms
    $terms = [
        'resources' => [],
        'sprints' => [],
        'categories' => [],
    ];

    // Loop through the taxonomy terms
    foreach( $taxonomyTerms as $term ) {

        // Add the term to the array
        switch( $term->vid ) {
            case 'web_team_resources':
                $terms[ 'resources' ][ $term->name ] = $term->tid;
                break;
            case 'update_sprints':
                $terms['sprints'][ $term->name ] = $term->tid;
                break;
            case 'internal_updates_categories':
                $terms['categories'][ $term->name ] = $term->tid;
                break;
        }
    }

    // Return the terms array
    return $terms;
}



function create_internal_update( $drupalBaseURL, &$terms, $repository, $categoryTerm, $sprintTerm, $ticketNumber, $ticketTitle, $dueDate, $milestoneNumber, $signature ) {

    // Output to GitHub what we're doing
    echo "Creating internal update for: \n";
    echo "     |- Site:     " . $repository . "\n";
    echo "     |- Category: " . $categoryTerm . "\n";
    echo "     |- Sprint:   " . $sprintTerm . "\n";
    echo "     |- Deploy:   " . $dueDate . "\n";
    echo "     |- Ticket:   " . $ticketNumber . "\n";
    echo "     |- Title:    " . $ticketTitle . "\n";

    // Create a cookie jar to maintain session cookies
    $cookieJar = new CookieJar();

    // Set up the Drupal REST API credentials
    $drupalClient = new Client([
        'base_uri' => $drupalBaseURL,
        'cookies' => $cookieJar,
    ]);

    // Login using cookie-based authentication
    $response = $drupalClient->post('/user/login?_format=json&token=' . $signature[ 'token' ] . '&timestamp=' . $signature[ 'timestamp' ] . '&endpoint=' . $signature[ 'endpoint' ], [
        'json' => [
            'name' => 'Internal Updates Bot',
            'pass' => '^7R#+"dOT)0;6@M£LYh-f^b,liO:H(KbNb8]cL-6GA_9al2ix7',
        ]
    ]);

    // Get a CSRF token in case we need it
    $tokenResponse = $drupalClient->get( '/session/token?token=' . $signature[ 'token' ] . '&timestamp=' . $signature[ 'timestamp' ] . '&endpoint=' . $signature[ 'endpoint' ] );
    $csrfToken = (string) $tokenResponse->getBody();

    // Check if the repository exists in the terms array
    if( !array_key_exists( $repository, $terms[ 'resources' ] ) ) {
 
        // Create the repository term and add it to the terms array
        $terms[ 'web_team_resources' ][ $repository ] = create_taxonomy_term( $drupalBaseURL, 'web_team_resources', $repository, $signature );
    }    
 
    // Check if the category exists in the terms array
    if( !array_key_exists( $categoryTerm, $terms[ 'categories' ] ) ) {
 
        // Create the category term and add it to the terms array
        $terms[ 'categories' ][ $categoryTerm ] = create_taxonomy_term( $drupalBaseURL, 'internal_update_categories', $categoryTerm, $signature );
    }  

    // Check if the sprint exists in the terms array
    if( !array_key_exists( $sprintTerm, $terms[ 'sprints' ] ) ) {
 
        // Create the sprint term and add it to the terms array
        $terms[ 'sprints' ][ $sprintTerm ] = create_taxonomy_term( $drupalBaseURL, 'update_sprints', $sprintTerm, $signature, $dueDate);
    }     

    // Prepare the data for the internal update
    $payload = [
        'headers' => [
            'Content-Type' => 'application/json',
            'X-CSRF-Token' => $csrfToken,
        ],
        'json' => [
            'type' => 'internal_update',
            'title' => [
                'value' => $ticketTitle,
            ],
            'field_jira_ticket_number' => [
                'value' => $ticketNumber,
            ],
            'field_category' => [
                'target_id' => $terms[ 'categories' ][ $categoryTerm ],
            ],
            'field_sprint' => [
                'target_id' => $terms[ 'sprints' ][ $sprintTerm ],
            ],
            'field_resources' => [
                'target_id' => $terms[ 'resources' ][ $repository ],
            ],
            'revision_log' => [
                'value' => 'Created by the github actions automatic changelog script on milestone #' . $milestoneNumber,
            ],
        ],
    ];

    // Get the result of the api export view
    $createContentResponse = $drupalClient->post( 'node?_format=json&token=' . $signature[ 'token' ] . '&timestamp=' . $signature[ 'timestamp' ] . '&endpoint=' . $signature[ 'endpoint' ], $payload );

}



function create_taxonomy_term( $drupalBaseURL, $vid, $name, $signature, $date = null ) {

    // Create a cookie jar to maintain session cookies
    $cookieJar = new CookieJar();

    // Set up the Drupal REST API credentials
    $termClient = new Client([
        'base_uri' => $drupalBaseURL,
        'cookies' => $cookieJar,
    ]);

    // Login using cookie-based authentication
    $response = $termClient->post('/user/login?_format=json&token=' . $signature[ 'token' ] . '&timestamp=' . $signature[ 'timestamp' ] . '&endpoint=' . $signature[ 'endpoint' ], [
        'json' => [
            'name' => 'Internal Updates Bot',
            'pass' => '^7R#+"dOT)0;6@M£LYh-f^b,liO:H(KbNb8]cL-6GA_9al2ix7',
        ]
    ]);

    // Get a CSRF token
    $tokenResponse = $termClient->get( '/session/token?token=' . $signature[ 'token' ] . '&timestamp=' . $signature[ 'timestamp' ] . '&endpoint=' . $signature[ 'endpoint' ] );
    $csrfToken = (string) $tokenResponse->getBody();

    // Set up the payload for creating the taxonomy term
    $payload = [
        'headers' => [
            'Content-Type' => 'application/json',
            'X-CSRF-Token' => $csrfToken,
        ],
        'json' => [
            'vid' => $vid,
            'name' => [
                'value' => $name,
            ],
            'revision_log_message' => [
                'value' => 'Created by the automatic changelog script',
            ],
        ],
    ];

    // Check if this is a sprint term
    if( $vid == 'update_sprints' ) {

        // Add on the deployment date
        $payload[ 'json' ][ 'field_sprint_deployment_date' ] = [
            'value' => $date,
        ];

        // Put this term at the top of the list
        $payload[ 'json' ][ 'weight' ] = [
            'value' => -1,
        ];            
    }

    // Output some feedback
    echo 'Creating term: ' . $name . "\n";

    // Create the taxonomy term
    $createTermResponse = $termClient->post( 'taxonomy/term?_format=json&token=' . $signature[ 'token' ] . '&timestamp=' . $signature[ 'timestamp' ] . '&endpoint=' . $signature[ 'endpoint' ], $payload );

    // Parse the response
    $termResponse = json_decode( $createTermResponse->getBody() );

    // Output some feedback
    echo " - Created term with TID " . $termResponse->tid[ 0 ]->value . "\n";

    // Return the term ID
    return $termResponse->tid[ 0 ]->value;
}

/*
echo '<pre>';
print_r($issues);
echo '</pre>';
*/
?>