<?php

namespace Drupal\raleigh_directory\Plugin\rest\resource;

use Drupal\rest\Plugin\ResourceBase;
use Drupal\rest\ResourceResponse;

use GuzzleHttp\Client;
use Microsoft\Graph\Graph;
use Microsoft\Graph\Model;

/**
 * Provides a Demo Resource
 *
 * @RestResource(
 *   id = "ad_employee_directory_resource",
 *   label = @Translation("AD Employee Directory Resource"),
 *   uri_paths = {
 *     "canonical" = "/directory/employees"
 *   }
 * )
 */
class DirectoryResource extends ResourceBase {

	/**
 	 * Responds to entity GET requests.
 	 * @return \Drupal\rest\ResourceResponse
 	 */
	public function get() {
		// Client info for connecting to AD
		$tenantId = "f03ae146-d945-4924-95c0-7b661c30ddbb";
		$clientId = "45ea2b24-5f63-4e8c-b639-b35337ad3824";
		$clientSecret = "wzmKFWIG881umcoZT20:#$=";

		// Use guzzle to get an access token using our credentials
		$guzzle = new \GuzzleHttp\Client(['verify' => false]);
		$url = 'https://login.microsoftonline.com/' . $tenantId . '/oauth2/token?api-version=1.0';
		$token = json_decode($guzzle->post($url, [
		'form_params' => [
			'client_id' => $clientId,
			'client_secret' => $clientSecret,
			'resource' => 'https://graph.microsoft.com/',
			'grant_type' => 'client_credentials',
		],
		])->getBody()->getContents());

		$accessToken = $token->access_token;

		// Create a Graph client
		$graph = new Graph();

		// Set our access token
		$graph->setAccessToken($accessToken);

		// Set up our graph query
		$queryParams = array(
			'$select' => 'photo,employeeId,userPrincipalName,department,displayName,businessPhones,givenName,jobTitle,mail,profilePhoto',
			'$top' => 999,
			'$filter' => $this->parseParameters(),
		);		

		// Append query parameters to the users url
		$getUsersUrl = '/users?' . http_build_query( $queryParams );

		// Execute our search
		$people = $graph->createRequest( 'GET', $getUsersUrl )
			->setReturnType(Model\User::class)
			->execute();		

		// Parse the results
		$people = $this->parseUsers( $people );

		// Set our response to be the results
		$response = ['message' => $people ];

		// Return the response
		return new ResourceResponse($response);
	}


	/*
	 * Function to parse the MS Graph object of type "user" into something JSON can work with 
	 */
	function parseUsers( $users ) {
		// Set up an empty array to handle our parsed users
		$people = [];

		// Ensure there's a response
		if( is_array( $users ) ) {

			// Loop through each of our users
			foreach( $users as $user ) {
				
				// Get the business phones
				$phones = $user->getBusinessPhones();

				// Check if there is a business phone set. This filters out a lot of admin "fake" users 
 				if( isset( $phones[ 0 ] ) && strlen( $phones[ 0 ] ) > 0 ) {

					// Set up our people array for this person
					$people[] = [
						'displayName' => $user->getDisplayName(),
						'department' => $user->getDepartment(),
						'mail' => $user->getMail(),
						'phone' => $phones[ 0 ],
					];
				}
			}
		}

		// Return the array of people in a php serialization friendly format
		return $people;
	}

	/*
	 * Function to parse any $_GET parameters. Not sure this is really intended by Drupal to be allowed, but
	 * it works for now.
	 */
	private function parseParameters() {
		// Array to hold passed search filters
		$filterStringArray = [];

		// Check if there is a firstname parameter
		if( isset( $_GET[ 'firstname' ] ) ) {

			// Add the search parameter onto our search stack
			array_push( $filterStringArray, 'startswith(givenName,\'' . $_GET[ 'firstname' ] .'\')' );
		}

		// Check if there is a lastname parameter
		if( isset( $_GET[ 'lastname' ] ) ) {

			// Add the search parameter onto our search stack
			array_push( $filterStringArray, 'startswith(surname,\'' . $_GET[ 'lastname' ] .'\')' );
		}

		// Check if there is a department parameter
		if( isset( $_GET[ 'department' ] ) ) {

			// Add the search parameter onto our search stack
			array_push( $filterStringArray, 'department eq \'' . $_GET[ 'lastname' ] .'\')' );
		}

		// Turn our filter array into one big giant string seperated by ands
		return join(" and ",$filterStringArray);
	}
}
