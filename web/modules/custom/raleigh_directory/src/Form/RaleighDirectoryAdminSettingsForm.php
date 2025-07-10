<?php

namespace Drupal\raleigh_directory\Form;

use Drupal\Component\Utility\Html;
use Drupal\Core\Form\ConfigFormBase;
use Drupal\Core\Form\FormStateInterface;

/**
 * Configure example settings for this site.
 */
class RaleighDirectoryAdminSettingsForm extends ConfigFormBase {




	/** 
	 * Config settings.
	 *
	 * @var string
	 */
	const SETTINGS = 'raleigh_directory.settings';


	/** 
	 * {@inheritdoc}
	 */
	public function getFormId() {
		return 'raleigh_directory_admin_settings';
	}


	/** 
	 * {@inheritdoc}
	 */
	protected function getEditableConfigNames() {
		return [
			static::SETTINGS,
		];
	}

	
	/** 
	 * Code for this form was reverse engineered from the google_analytics module for the most part
	 * {@inheritdoc}
	 */
	public function buildForm(array $form, FormStateInterface $form_state) {

		// Load the config for the module
		$config = $this->config (static::SETTINGS );
	
		// Display our api settings form
		$form[ 'api' ] = [
			'#type' => 'details',
			'#title' => $this->t( 'API Connection Strings' ),
			'#open' => $form_state->get( 'api_details' ),
			'#description' => $this->t( 'The keys needed to authenticate with Active Directory.' ),
		];

		// Flags to determine if an API key field is missing
		$requireAPI = true;
		$requireClient = true;
		$requireSecret = true;

		// String to display as placeholder text
		$placeholder = '';

		if( strlen( $config->get( 'tennant_id' ) ) > 0 ) {
			$placeholder = 'A value is stored for the tennant ID.';
			$requireAPI = false;
		}

		$form[ 'api' ][ 'tennant' ] = [
			'#type' => 'textfield',
			'#required' => $requireAPI,
			'#title' => $this->t( 'API Tennant ID' ),
			'#description' => $this->t( 'The tennant ID.' ),
			'#placeholder' => strlen( $placeholder ) > 0 ? $placeholder : '',
			'#attributes' => [
				'autocomplete' => 'off',
			],
		];

		if( strlen( $config->get( 'client_id' ) ) > 0 ) {
			$placeholder = 'A value is stored for the Client ID.';
			$requireClient = false;
		}

		$form[ 'api' ][ 'client' ] = [
			'#type' => 'textfield',
			'#required' => $requireClient,
			'#title' => $this->t( 'API Client ID' ),
			'#description' => $this->t( 'The client ID.' ),
			'#placeholder' => strlen( $placeholder ) > 0 ? $placeholder : '',		
			'#attributes' => [
				'autocomplete' => 'off',
			],
		];

		if( strlen( $config->get( 'client_secret' ) ) > 0 ) {
			$placeholder = 'A value is stored for the Client Secret.';
			$requireSecret = false;
		}

		$form[ 'api' ][ 'secret' ] = [
			'#type' => 'textfield',
			'#required' => $requireSecret,
			'#title' => $this->t( 'API Client Secret' ),
			'#description' => $this->t( 'The client secret.' ),
			'#placeholder' => strlen( $placeholder ) > 0 ? $placeholder : '',		
			'#attributes' => [
				'autocomplete' => 'off',
			],
		];


		/*
		 * ---------------------------------------------------------
		 * CUSTOM / OVERRIDEN USERS
		 * ---------------------------------------------------------
		 */

		// Get the value of injection_count, if it is set
		$injection_count = $form_state->get( 'injection_count' );

		// If injection_count is null, we are loading the page for the first time
		if( $injection_count === null ) {

			// Load the config for users to be injected
			$injections = json_decode( $config->get( 'injections' ) );
			
			// If there were no users set, set the value to 1 to show the empty row
			$injection_count = empty( $injections ) ? 0 : count( $injections );

			// Update the form state
			$form_state->set( 'injection_count', $injection_count );
		}

		// Get the html ID of the "edit-users" element
		$wrapper_id = Html::getUniqueId( 'edit-users' );

		// Check if we have set a status for the injection details collapable widget
		$injectionsDetails = $form_state->get( 'injection_details' );

		// No data found for the injection details widget
		if( $injectionsDetails === null ) {

			// Set that we haven't opened the injection details tab
			$form_state->set( 'injection_details', false );
		}

		// Display our user injection form
		$form[ 'injection' ] = [
			'#type' => 'details',
			'#tree' => TRUE,
			'#title' => $this->t( 'Custom Entries and Individual Overrides' ),
			'#open' => $injectionsDetails,
			'#prefix' => '<div id="'. $wrapper_id .'">',
			'#description' => $this->t( 'Users who do not exist in AD but should be in the directory can be added here manually. You can also override an existing users data by adding them to this form. Users will match on either display name or email, and if a match is found the values here will be used over those in Active Directory.' ),
			'#suffix' => '</div>',
		];

		// Set up the injected user table
		$form[ 'injection' ][ 'table' ] = [
			'#type' => 'table',
			'#tree' => TRUE,
			'#header' => array(
				$this->t( 'Display Name (Last, First)' ),
				$this->t( 'E-Mail' ),
				$this->t( 'Phone Number' ),
				$this->t( 'Department' ),
				$this->t( '' ),
			),
		];

		// Loop through all of the injected users
		for ($i = 0; $i < $injection_count; $i++) {

			// Check if we have an array of hidden IDs and if so, if this item is in that array
			if( is_array( $form_state->get( 'remove_injection_ids' ) ) && in_array( $i, $form_state->get( 'remove_injection_ids' ) ) ) {

				// Don't show this row
				continue;
			}

			$form[ 'injection' ][ 'table' ][ $i ][ 'displayName' ] = [
				'#default_value' => ( $injections[ $i ]->displayName ?? '' ),
				'#size' => 50,
				'#type' => 'textfield',
			];

			$form[ 'injection' ][ 'table' ][ $i ][ 'email' ] = [
				'#default_value' => ( $injections[ $i ]->email ?? '' ),
				'#size' => 50,
				'#type' => 'email',
			];
			
			$form[ 'injection' ][ 'table' ][ $i ][ 'phone' ] = [
				'#default_value' => ( $injections[ $i ]->phone ?? '' ),
				'#size' => 20,
				'#type' => 'tel',
			];
			
			$form[ 'injection' ][ 'table' ][ $i ][ 'department' ] = [
				'#default_value' => ( $injections[ $i ]->department ?? '' ),
				'#size' => 50,
				'#type' => 'textfield',
			];
			
			// If there are more than one row, we need to show the remove button
			if( $injection_count > 0 ) {
				$form[ 'injection' ][ 'table' ][ $i ][ 'remove' ] = [
					'#type' => 'submit',
					'#name' => 'remove_injection_ids_'.$i,
					'#value' => $this->t( 'Remove' ),
					'#buttonType' => 'injection',					
					'#submit' => ['::removeCallback'],
					'#limit_validation_errors' => [],
					'#ajax' => [
						'callback' => '::fieldCallback',
						'wrapper' => $wrapper_id,
					],
				];			
			}
		}

		// Add the add user button to our form
		$form[ 'injection' ][ 'add_injection' ] = [
			'#type' => 'submit',
			'#value' => $this->t('Add another user'),
			'#buttonType' => 'injection',				
			'#name' => '_add_user',
			'#submit' => [ '::addCallback' ],
			'#ajax' => [
				'callback' => '::fieldCallback',
				'wrapper' => $wrapper_id,
				'effect' => 'fade',
			],
		];

		/*
		 * ---------------------------------------------------------
		 * HIDDEN USERS
		 * ---------------------------------------------------------
		 */

		// Get the value of hidden_count, if it is set
		$hidden_count = $form_state->get( 'hidden_count' );

		// If hidden_count is null, we are loading the page for the first time
		if( $hidden_count === null ) {

			// Load the config for users to be hidden
			$hidden = json_decode( $config->get( 'hidden' ) );
			
			// If there were no users set, set the value to 1 to show the empty row
			$hidden_count = empty( $hidden ) ? 0 : count( $hidden );

			// Update the form state
			$form_state->set( 'hidden_count', $hidden_count );
		}

		// Get the html ID of the "edit-users" element
		$wrapper_id = Html::getUniqueId( 'edit-hidden' );		

		// Check if we have set a status for the hidden users details collapable widget
		$hiddenDetails = $form_state->get( 'hidden_details' );

		// No data found for the hidden users details widget
		if( $hiddenDetails === null ) {

			// Set that we haven't opened the hidden users details tab
			$form_state->set( 'hidden_details', false );
		}

		// Display the hide user form
		$form[ 'hidden' ] = [
			'#type' => 'details',
			'#tree' => TRUE,
			'#title' => $this->t( 'Hidden Users' ),
			'#open' => $hiddenDetails,			
			'#prefix' => '<div id="'. $wrapper_id .'">',
			'#description' => $this->t( 'Email addresses of users who should not be in the directory.' ),
			'#suffix' => '</div>',
		];

		// Set up the hide user table
		$form[ 'hidden' ][ 'table' ] = [
			'#type' => 'table',
			'#tree' => TRUE,
			'#header' => array(
				$this->t( 'E-Mail' ),
				$this->t( '' ),
			),
		];

		// Loop through all of the injected users
		for ($i = 0; $i < $hidden_count; $i++) {

			// Check if we have an array of hidden IDs and if so, if this item is in that array
			if( is_array( $form_state->get( 'remove_hidden_ids' ) ) && in_array( $i, $form_state->get( 'remove_hidden_ids' ) ) ) {
				
				// Don't display this row
				continue;
			}

			$form[ 'hidden' ][ 'table' ][ $i ][ 'email' ] = [
				'#default_value' => ( $hidden[ $i ]->email ?? '' ),
				'#size' => 50,
				'#type' => 'email',
			];
			
			// If there are more than one row, we need to show the remove button
			if( $hidden_count > 0 ) {
				$form[ 'hidden' ][ 'table' ][ $i ][ 'remove' ] = [
					'#type' => 'submit',
					'#name' => 'remove_hidden_ids_'.$i,
					'#buttonType' => 'hidden',
					'#value' => $this->t( 'Remove' ),
					'#submit' => ['::removeCallback'],
					'#limit_validation_errors' => [],
					'#ajax' => [
						'callback' => '::fieldCallback',
						'wrapper' => $wrapper_id,
					],
				];			
			}
		}

		// Add the add user button to our form
		$form[ 'hidden' ][ 'users' ] = [
			'#type' => 'submit',
			'#value' => $this->t('Add Hidden User'),
			'#name' => '_add_hidden',
			'#buttonType' => 'hidden',			
			'#submit' => [ '::addCallback' ],
			'#ajax' => [
				'callback' => '::fieldCallback',
				'wrapper' => $wrapper_id,
				'effect' => 'fade',
			],
		];			



		/*
		 * ---------------------------------------------------------
		 * HIDDEN TITLES
		 * ---------------------------------------------------------
		 */

		// Get the value of titles_count, if it is set
		$titles_count = $form_state->get( 'title_count' );

		// If titles_count is null, we are loading the page for the first time
		if( $titles_count === null ) {

			// Load the config for users to be hidden
			$titles = json_decode( $config->get( 'titles' ) );
			
			// If there were no users set, set the value to 1 to show the empty row
			$titles_count = empty( $titles ) ? 0 : count( $titles );

			// Update the form state
			$form_state->set( 'title_count', $titles_count );
		}

		
		// Get the html ID of the "edit-users" element
		$wrapper_id = Html::getUniqueId( 'edit-titles' );		

		/*
		// Get the html ID of the "edit-hidden" element
		$wrapper_id = Html::getUniqueId( 'edit-hidden' );		
		*/

		// Check if we have set a status for the title details collapable widget
		$titleDetails = $form_state->get( 'title_details' );

		// No data found for the title details widget
		if( $titleDetails === null ) {

			// Set that we haven't opened the title details tab
			$form_state->set( 'title_details', false );
		}

		// Display the hide titles form
		$form[ 'title' ] = [
			'#type' => 'details',
			'#tree' => TRUE,
			'#title' => $this->t( 'Hidden Job Titles' ),
			'#open' => $titleDetails,
			'#prefix' => '<div id="'. $wrapper_id .'">',
			'#description' => $this->t( 'Users who have these titles will not appear in the public directory.' ),
			'#suffix' => '</div>',
		];

		// Set up the hide_titles user table
		$form[ 'title' ][ 'table' ] = [
			'#type' => 'table',
			'#tree' => TRUE,
			'#header' => array(
				$this->t( 'Title' ),
				$this->t( '' ),
			),
		];

		// Loop through all of the titles
		for ($i = 0; $i < $titles_count; $i++) {

			// Check if we have an array of hidden IDs and if so, if this item is in that array
			if( is_array( $form_state->get( 'remove_title_ids' ) ) && in_array( $i, $form_state->get( 'remove_title_ids' ) ) ) {

				// Don't display this row
				continue;
			}

			$form[ 'title' ][ 'table' ][ $i ][ 'title' ] = [
				'#default_value' => ( $titles[ $i ]->title ?? '' ),
				'#size' => 50,
				'#type' => 'textfield',
			];
			
			// If there are more than one row, we need to show the remove button
			if( $titles_count > 0 ) {
				$form[ 'title' ][ 'table' ][ $i ][ 'remove' ] = [
					'#type' => 'submit',
					'#name' => 'remove_title_ids_'.$i,
					'#buttonType' => 'title',
					'#value' => $this->t( 'Remove' ),
					'#submit' => ['::removeCallback'],
					'#limit_validation_errors' => [],
					'#ajax' => [
						'callback' => '::fieldCallback',
						'wrapper' => $wrapper_id,
					],
				];			
			}
		}

		// Add the add user button to our form
		$form[ 'title' ][ 'add_title' ] = [
			'#type' => 'submit',
			'#value' => $this->t('Add Hidden Job Title'),
			'#buttonType' => 'title',
			'#name' => '_add_hidden',
			'#submit' => [ '::addCallback' ],
			'#ajax' => [
				'callback' => '::fieldCallback',
				'wrapper' => $wrapper_id,
				'effect' => 'fade',
			],
		];			

		/*
		 * ---------------------------------------------------------
		 * DEPARTMENT SELECT
		 * ---------------------------------------------------------
		 */		

		// Get the value of department_count, if it is set
		$department_count = $form_state->get( 'department_count' );

		// If department_count is null, we are loading the page for the first time
		if( $department_count === null ) {

			// Load the config for departments
			$departments = json_decode( $config->get( 'departmentOptions' ) );
			
			// If there were no departments set, set the value to 1 to show the empty row
			$department_count = empty( $departments ) ? 0 : count( $departments );

			// Update the form state
			$form_state->set( 'department_count', $department_count );
		}

		// Get the html ID of the "edit-departments" element
		$wrapper_id = Html::getUniqueId( 'edit-departments' );

		// Check if we have set a status for the department details collapable widget
		$departmentDetails = $form_state->get( 'department_details' );	

		// No data found for the department details widget
		if( $departmentDetails === null ) {	

			// Set that we haven't opened the department details tab
			$form_state->set( 'department_details', false );
		}	

		// Display the department form
		$form[ 'department' ] = [
			'#type' => 'details',
			'#tree' => TRUE,
			'#title' => $this->t( 'Department Select Options' ),
			'#open' => $departmentDetails,
			'#prefix' => '<div id="'. $wrapper_id .'">',
			'#description' => $this->t( 'Departments names and AD values to populate the department select form filter with. These will be automatically alphabetized upon saving the form.' ),
			'#suffix' => '</div>',
		];	

		// Set up the department table
		$form[ 'department' ][ 'table' ] = [
			'#type' => 'table',
			'#tree' => TRUE,
			'#header' => array(
				$this->t( 'AD Value' ),
				$this->t( 'Visible Name' ),
			),
		];

		// Loop through all of the departments
		for ($i = 0; $i < $department_count; $i++) {

			// Check if we have an array of hidden IDs and if so, if this item is in that array
			if( is_array( $form_state->get( 'remove_department_ids' ) ) && in_array( $i, $form_state->get( 'remove_department_ids' ) ) ) {

				// Don't display this row
				continue;
			}

			$form[ 'department' ][ 'table' ][ $i ][ 'id' ] = [
				'#default_value' => ( $departments[ $i ]->id ?? '' ),
				'#size' => 50,
				'#type' => 'textfield',
			];

			$form[ 'department' ][ 'table' ][ $i ][ 'name' ] = [
				'#default_value' => ( $departments[ $i ]->name ?? '' ),
				'#size' => 50,
				'#type' => 'textfield',
			];
			
			// If there are more than one row, we need to show the remove button
			if( $department_count > 0 ) {
				$form[ 'department' ][ 'table' ][ $i ][ 'remove' ] = [
					'#type' => 'submit',
					'#name' => 'remove_department_ids_'.$i,
					'#buttonType' => 'department',
					'#value' => $this->t( 'Remove' ),
					'#submit' => ['::removeCallback'],
					'#limit_validation_errors' => [],
					'#ajax' => [
						'callback' => '::fieldCallback',
						'wrapper' => $wrapper_id,
					],
				];			
			}
		}

		// Add the add user button to our form
		$form[ 'department' ][ 'add_department' ] = [
			'#type' => 'submit',
			'#value' => $this->t('Add Select Option'),
			'#buttonType' => 'department',
			'#name' => '_add_department',
			'#submit' => [ '::addCallback' ],
			'#ajax' => [
				'callback' => '::fieldCallback',
				'wrapper' => $wrapper_id,
				'effect' => 'fade',
			],
		];

		// Return our form
		return parent::buildForm($form, $form_state);
	}

	/** 
	 * {@inheritdoc}
	 */
  	public function submitForm(array &$form, FormStateInterface $form_state) {

		// Turn the injection information into a string for storage
		$injections = $this->parseInjections( $form_state->getValue( [ 'injection', 'table' ] ) );
		$hidden = $this->parseHidden( $form_state->getValue( [ 'hidden', 'table' ] ) );
		$titles = $this->parseTitles( $form_state->getValue( [ 'title', 'table' ] ) );
		$departmentOptions = $this->parseDepartments( $form_state->getValue( [ 'department', 'table' ] ) );

		// Only save tennant / client / secret config if data was entered in them
		if( strlen( $form_state->getValue( 'tennant' ) ) > 0 ) {
			$this->config(static::SETTINGS)->set( 'tennant_id', $form_state->getValue( 'tennant' ) );
		}

		if( strlen( $form_state->getValue( 'client' ) ) > 0 ) {
			$this->config(static::SETTINGS)->set( 'client_id', $form_state->getValue( 'client' ) );
		}

		if( strlen( $form_state->getValue( 'secret' ) ) > 0 ) {
			$this->config(static::SETTINGS)->set( 'client_secret', $form_state->getValue( 'secret' ) );
		}

		// Retrieve the configuration.
		$this->config(static::SETTINGS)
			// Set the submitted configuration setting.
			->set( 'injections', $injections )
			->set( 'hidden', $hidden )
			->set( 'titles', $titles )
			->set( 'departmentOptions', $departmentOptions )
			->save();

		// Trigger the parent submit form
		parent::submitForm($form, $form_state);
	}


	/**
	 * Callback for ajax buttons.
	 *
	 * Selects and returns the fieldset with the names in it.
	 */
	public function fieldCallback(array &$form, FormStateInterface $form_state) {
		// Get our triggering element
		$trigger = $form_state->getTriggeringElement();

		// Return the fieldset of the type clicked
		return $form[ $trigger[ '#buttonType' ] ];
	}


	/**
  	 * Generic submit handler for the "add" buttons.
   	 */
	public function addCallback(array &$form, FormStateInterface $form_state) {

		// Get our triggering element
		$trigger = $form_state->getTriggeringElement();

		// Get the what type of remove button was pressed
		$type = $trigger[ '#buttonType' ];

		// Get the current number of items in the list
		$count = $form_state->get( $type . '_count');

		// Update the number of items by one
		$form_state->set( $type . '_count', $count + 1 );

		// Keep the title details tab open on form rebuild
		$form_state->set( $type . '_details', true );
		
		// Rebuild the form
		$form_state->setRebuild();
	}


	/**
	 * Generic submit handler for the "remove" buttons on the form
	 */
	public function removeCallback( array &$form, FormStateInterface $form_state ) {

		// Get our triggering element
		$trigger = $form_state->getTriggeringElement();

		// Get the what type of remove button was pressed
		$type = $trigger[ '#buttonType' ];

		// Figure out which row was marked to be removed
		$id = ( int ) substr( $trigger[ '#name' ], strlen( 'remove_' . $type . '_ids_' ) );

		// Try to load the array of hidden IDs for this type
		$hiddenIDs = $form_state->get( 'remove_' . $type . '_ids' );
	
		// Check if we failed to load the array
		if( $hiddenIDs === null ) {

			// Initialize a new array to hold our hidden IDs
			$hiddenIDs = [];
		}

		// Push this ID onto our hidden IDs array
		$hiddenIDs[] = $id;

		// Update the form state with our new hidden IDs array
		$form_state->set( 'remove_' . $type . '_ids', $hiddenIDs );

		// Keep the title details tab open on form rebuild
		$form_state->set( $type . '_details', true );

		// Trigger a rebuild of the form
		$form_state->setRebuild();
	}


	/**
	 * Parse the injected users into json so we can easily store it
	 */
	private function parseInjections( $injections ) {

//		\Drupal::logger('my_module')->notice( '<pre>' . print_r( $injections, 1 ) . '</pre>');


		// Return empty if there's no data in the form for this field
		if( !is_array( $injections ) ) {
			return json_encode( '' );
		}

		// Set up an empty array to hold our users
		$users = [];

		// Loop through each of the users to inject
		foreach( $injections as $key => $value ) {

			// We only care if it has an integer key
			if( is_int( $key ) ) {

				// Push the data for the injected user onto the user array
				$users[] = [
					'displayName' => $value[ 'displayName' ],
					'email' => $value[ 'email' ],
					'phone' => $value[ 'phone' ],
					'department' => $value[ 'department' ],
				];
			}
		}

		// Return a JSON encoded version of the data
		return json_encode( $users );
	}



	/**
	 * Parse the hidden users into json so we can easily store it
	 */
	private function parseHidden( $hidden ) {

		// Return empty if there's no data in the form for this field
		if( !is_array( $hidden ) ) {
			return json_encode( '' );
		}

		// Set up an empty array to hold our users
		$users = [];

		// Loop through each of the users to inject
		foreach( $hidden as $key => $value ) {

			// We only care if it has an integer key
			if( is_int( $key ) ) {

				// Push the data for the injected user onto the user array
				$users[] = [
					'email' => $value[ 'email' ],
				];
			}
		}

		// Return a JSON encoded version of the data
		return json_encode( $users );
	}



	/**
	 * Parse the hidden titles into json so we can easily store it
	 */
	private function parseTitles( $titlesToHide ) {

		// Return empty if there's no data in the form for this field
		if( !is_array( $titlesToHide ) ) {
			return json_encode( '' );
		}

		// Set up an empty array to hold our users
		$titles = [];

		// Loop through each of the users to inject
		foreach( $titlesToHide as $key => $value ) {

			// We only care if it has an integer key
			if( is_int( $key ) ) {

				// Push the data for the injected user onto the user array
				$titles[] = [
					'title' => $value[ 'title' ],
				];
			}
		}

		// Return a JSON encoded version of the data
		return json_encode( $titles );
	}

	/*
	 * Parse the departments into json so we can easily store it
	 */
	private function parseDepartments( $departments ) {
		
		// Return empty if there's no data in the form for this field
		if( !is_array( $departments ) ) {
			return json_encode( '' );
		}

		// Set up an empty array to hold our users
		$departmentsArray = [];

		// Loop through each of the users to inject
		foreach( $departments as $key => $value ) {

			// We only care if it has an integer key
			if( is_int( $key ) ) {

				// Push the data for the injected user onto the user array
				$departmentsArray[] = [
					'id' => $value[ 'id' ],
					'name' => $value[ 'name' ],
				];
			}
		}

		// Sort the departments by name
		usort( $departmentsArray, function( $a, $b ) {
			return strcmp( $a[ 'name' ], $b[ 'name' ] );
		} );

		// Return a JSON encoded version of the data
		return json_encode( $departmentsArray );
	}
}
