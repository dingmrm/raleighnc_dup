<?php

namespace Drupal\raleigh_directory\Plugin\rest\resource;

use Drupal\rest\Plugin\ResourceBase;
use Drupal\rest\ResourceResponse;
use Drupal\rest\ModifiedResourceResponse;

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
 *     "canonical" = "/directory/employees/external"
 *   }
 * )
 */
class DirectoryResource extends ResourceBase {

	/**
 	 * Responds to entity GET requests.
 	 * @return \Drupal\rest\ResourceResponse
 	 */
	public function get() {

		// Load the config for the module
		$config = \Drupal::config( 'raleigh_directory.settings' );

		// Load our connection information from the module configuration
		$tenantId = $config->get( 'tennant_id' );
		$clientId = $config->get( 'client_id' );
		$clientSecret = $config->get( 'client_secret' );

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

		// Return the response without any caching
		return new ModifiedResourceResponse( $people, 200 );
	}



	/*
	 * Function to parse the MS Graph object of type "user" into something JSON can work with 
	 */
	function parseUsers( $users ) {
		// Set up an empty array to handle our parsed users
		$people = [];

		// Load the config for the module
		$config = \Drupal::config( 'raleigh_directory.settings' );

		// Set up an empty array to hold the departments
		$deparments = [];

		// Decode the department options from the configuration
		$departmentsConfig = json_decode( $config->get( 'departmentOptions' ) );

		// Loop through all of the departments
		foreach( $departmentsConfig as $item ) {

			// Add the department to our array
			$departments[ $item->id ] = $item->name;
		}

		// Ensure there's a response
		if( is_array( $users ) ) {

			// Decode our job titles to hide from the results based on our module config
			$hiddenTitles = json_decode( $config->get( 'titles' ) );

			// Loop through each of our users
			foreach( $users as $user ) {
				
				// Ensure this record has an employee ID
				if( $user->getEmployeeId() !== null ) {

					// Get the business phones
					$phones = $user->getBusinessPhones();

					// Assume this user is okay to show based on title
					$safeTitle = true;

					// Loop through all of the titles that should be hidden
					foreach( $hiddenTitles as $title ) {

						// Check if this user's title is one that should remove them from the directory
						if( strtolower( $user->getJobTitle() ) == strtolower( $title->title ) ) {

							// Do not add this user to our people array
							$safeTitle = false;
						}
					}

					// Check if there is a business phone set. This filters out a lot of admin "fake" users 
					if( isset( $phones[ 0 ] ) && strlen( $phones[ 0 ] ) > 0 && $safeTitle && strlen( $user->getDepartment() > 0 ) ) {

						// Ensure they have a mail and it's a raleighnc.gov address
						if( strlen( $user->getMail() > 0 ) && strpos( $user->getMail(), '@raleighnc.gov') !== false ) {

							// Get the first phone number
							$phoneNumber = $phones[ 0 ];

							// Does this phone number have a dash
							if( strpos( $phoneNumber, '-' ) === false ) {

								// Fix the formatting
								$phoneNumber = substr( $phoneNumber, 0, 3 ) . '-' . substr( $phoneNumber, 3, 3 ) . '-' . substr( $phoneNumber, 6) ;
							}

							// Override our department if we need it
							$userDepartment = $departments[ $user->getDepartment() ];

							// Set up our people array for this person
							$people[] = [
								'displayName' => $user->getDisplayName(),
								'department' => $userDepartment,
								'mail' => $user->getMail(),
								'phone' => $phoneNumber,
							];
						}
					}
				}
			}
		}

		// Decode the JSON of any overridden / injected users from our module config
		$injectedUsers = json_decode( $config->get( 'injections' ) );

		// Decode our hidden users from our module config
		$hiddenUsers = json_decode( $config->get( 'hidden' ) );

		// Set up an empty array to hold the indexes to remove from the people array based on module overrides
		$hiddenIndexes = [];

		// Loop through each of the users
		foreach( $injectedUsers as $injection ) {
			
			// Assume we have a new user to inject
			$newUser = true;

			// Loop through the results from AD until we have seen everyone or we found an existing matching user
			for( $i = 0; $i < count( $people) && $newUser; $i++ ) {
				
				// Check if the current AD record matches the person we assume to be a new user, indicating it's not a new user
				if( strtolower( $people[ $i ][ 'displayName' ] ) == strtolower( $injection->displayName ) || strtolower( $people[ $i ][ 'mail' ] ) == strtolower( $injection->email ) ) {

					// Check if we are limiting based on department
					if( isset( $_GET[ 'department' ] ) ) {

						// Check if the department being searched for matches this users department
						if( $_GET[ 'department' ] == $injection->department ) {
							
							// The new department matches our search, so safe to override
							$people[ $i ] = [
								'displayName' => $injection->displayName,
								'department' => $injection->department,
								'mail' => $injection->email,
								'phone' => $injection->phone,
							];

							// Indicate this user is not a new user
							$newUser = false;
						}
						
					// We are not limiting by department so safe to override
					} else {

						// Override the AD results
						$people[ $i ] = [
							'displayName' => $injection->displayName,
							'department' => $injection->department,
							'mail' => $injection->email,
							'phone' => $injection->phone,
						];
					
						// Indicate this user is not a new user
						$newUser = false;
					}
				}

				// Check if the current user we're examing should be hidden based on their email
				foreach( $hiddenUsers as $hidden ) {

					// See if our mails match
					if( strtolower( $people[ $i ][ 'mail' ] ) == strtolower( $hidden->email ) ) {

						// They do, so indicate that we want to remove this index from the result
						$hiddenIndexes[] = $i;
					}
				}
			}

			// Ensure we're not adding someone who should be filtered out based on user parameters, starting with department
			if( isset( $_GET[ 'department' ] ) ) {

				// Check if the department being searched for matches this users department
				if( $_GET[ 'department' ] != $injection->department ) {

					// It doesn't so don't add this user
					$newUser = false;
				}
			}

			// Check if we are looking for first or last names
			if( isset( $_GET[ 'firstname' ] ) || isset( $_GET[ 'lastname' ] ) ) {

				// Explode our display name
				$name = explode( ',', $injection->displayName );

				// Check if the last names match
				if( isset( $_GET[ 'lastname' ] ) && $_GET[ 'lastname' ] != $name[ 0 ] ) {

					// They don't, so not someone to add to the array
					$newUser = false;
				}

				// Check if the first names match
				if( isset( $_GET[ 'firstname' ] ) && $_GET[ 'firstname' ] != $name[ 1 ] ) {

					// They don't, so not someone to add to the array
					$newUser = false;
				}

			}

			// This person is indeed a user to manually add to the directory
			if( $newUser ) {

				// Push them onto the people array
				$people[] = [
					'displayName' => $injection->displayName,
					'department' => $injection->department,
					'mail' => $injection->email,
					'phone' => $injection->phone,
				];
			}
		}	

		// Loop through the indexes to hide
		foreach( $hiddenIndexes as $index ) {

			// Remove that person from the array
			unset( $people[ $index ] );
		}

		// Sort the array by department and displayname
		usort( $people, 'self::peopleSort' );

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

			// Load the config for the module
			$config = \Drupal::config( 'raleigh_directory.settings' );

			// Load the department options from the configuration
			$departmentConfig = json_decode( $config->get( 'departmentOptions' ) );

			// Set up a variable to hold the department active directory value
			$departmentID = null;

			// Go through all of the departments
			foreach( $departmentConfig as $department ) {

				// Check if the department name matches the one being searched for
				if( $department->name == $_GET[ 'department' ] ) {

					// Set the department ID to the one from the config
					$departmentID = $department->id;

					// End the foreach
					break;
				}
			}

			// Ensure we have a department ID to search for
			if( $departmentID !== null ) {

				// Add the search parameter onto our search stack
				array_push( $filterStringArray, 'department eq \'' . $departmentID .'\'' );
			}
		}

		// Turn our filter array into one big giant string seperated by ands
		return join(" and ",$filterStringArray);
	}



	/**
	 * Sort our people array
	 */
	private static function peopleSort( $a, $b ) {
		if( $a[ 'department' ] == $b[ 'department' ] ) {
			return $a[ 'displayName' ] < $b[ 'displayName' ] ? -1 : 1;
		}

		return $a[ 'department' ] < $b[ 'department' ] ? -1 : 1;
	}
}
