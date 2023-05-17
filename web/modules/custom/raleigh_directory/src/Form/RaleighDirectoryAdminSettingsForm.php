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
			'#type' => 'password',
			'#required' => $requireAPI,
			'#title' => $this->t( 'API Tennant ID' ),
			'#description' => $this->t( 'The tennant ID.' ),
			'#placeholder' => strlen( $placeholder ) > 0 ? $placeholder : '',
		];

		if( strlen( $config->get( 'client_id' ) ) > 0 ) {
			$placeholder = 'A value is stored for the Client ID.';
			$requireClient = false;
		}

		$form[ 'api' ][ 'client' ] = [
			'#type' => 'password',
			'#required' => $requireClient,
			'#title' => $this->t( 'API Client ID' ),
			'#description' => $this->t( 'The client ID.' ),
			'#placeholder' => strlen( $placeholder ) > 0 ? $placeholder : '',		
		];

		if( strlen( $config->get( 'client_secret' ) ) > 0 ) {
			$placeholder = 'A value is stored for the Client Secret.';
			$requireSecret = false;
		}

		$form[ 'api' ][ 'secret' ] = [
			'#type' => 'password',
			'#required' => $requireSecret,
			'#title' => $this->t( 'API Client Secret' ),
			'#description' => $this->t( 'The client secret.' ),
			'#placeholder' => strlen( $placeholder ) > 0 ? $placeholder : '',		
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

		// Display our user injection form
		$form[ 'injections' ] = [
			'#type' => 'details',
			'#title' => $this->t( 'Custom Entries and Individual Overrides' ),
			'#prefix' => '<div id="'. $wrapper_id .'">',
			'#description' => $this->t( 'Users who do not exist in AD but should be in the directory can be added here manually. You can also override an existing users data by adding them to this form. Users will match on either display name or email, and if a match is found the values here will be used over those in Active Directory.' ),
			'#suffix' => '</div>',
		];

		// Set up the injected user table
		$form[ 'injections' ][ 'users' ] = [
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

			// Ensure removed rows don't display
			if( $i === $form_state->get( 'remove_injection_ids' ) ) {
				continue;
			}

			$form[ 'injections' ][ 'users' ][ $i ][ 'displayName' ] = [
				'#default_value' => ( $injections[ $i ]->displayName ?? '' ),
				'#size' => 50,
				'#type' => 'textfield',
			];

			$form[ 'injections' ][ 'users' ][ $i ][ 'email' ] = [
				'#default_value' => ( $injections[ $i ]->email ?? '' ),
				'#size' => 50,
				'#type' => 'email',
			];
			
			$form[ 'injections' ][ 'users' ][ $i ][ 'phone' ] = [
				'#default_value' => ( $injections[ $i ]->phone ?? '' ),
				'#size' => 20,
				'#type' => 'tel',
			];
			
			$form[ 'injections' ][ 'users' ][ $i ][ 'department' ] = [
				'#default_value' => ( $injections[ $i ]->department ?? '' ),
				'#size' => 50,
				'#type' => 'textfield',
			];
			
			// If there are more than one row, we need to show the remove button
			if( $injection_count > 0 ) {
				$form[ 'injections' ][ 'users' ][ $i ][ 'remove' ] = [
					'#type' => 'submit',
					'#name' => 'remove_injection_ids_'.$i,
					'#value' => $this->t( 'Remove' ),
					'#submit' => ['::removeInjectionCallback'],
					'#limit_validation_errors' => [],
					'#ajax' => [
						'callback' => '::injectionsFieldCallback',
						'wrapper' => $wrapper_id,
					],
				];			
			}
		}

		// Add the add user button to our form
		$form[ 'injections' ][ 'add_injection' ] = [
			'#type' => 'submit',
			'#value' => $this->t('Add another user'),
			'#name' => '_add_user',
			'#submit' => [ '::addOneInjection' ],
			'#ajax' => [
				'callback' => '::injectionsFieldCallback',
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

		// Display the hide user form
		$form[ 'hide_users' ] = [
			'#type' => 'details',
			'#title' => $this->t( 'Hidden Users' ),
			'#prefix' => '<div id="'. $wrapper_id .'">',
			'#description' => $this->t( 'Email addresses of users who should not be in the directory.' ),
			'#suffix' => '</div>',
		];

		// Set up the hide user table
		$form[ 'hide_users' ][ 'hidden' ] = [
			'#type' => 'table',
			'#tree' => TRUE,
			'#header' => array(
				$this->t( 'E-Mail' ),
				$this->t( '' ),
			),
		];

		// Loop through all of the injected users
		for ($i = 0; $i < $hidden_count; $i++) {

			// Ensure removed rows don't display
			if( $i === $form_state->get( 'remove_hidden_ids' ) ) {
				continue;
			}

			$form[ 'hide_users' ][ 'hidden' ][ $i ][ 'email' ] = [
				'#default_value' => ( $hidden[ $i ]->email ?? '' ),
				'#size' => 50,
				'#type' => 'email',
			];
			
			// If there are more than one row, we need to show the remove button
			if( $hidden_count > 0 ) {
				$form[ 'hide_users' ][ 'hidden' ][ $i ][ 'remove' ] = [
					'#type' => 'submit',
					'#name' => 'remove_hidden_ids_'.$i,
					'#value' => $this->t( 'Remove' ),
					'#submit' => ['::removeHiddenCallback'],
					'#limit_validation_errors' => [],
					'#ajax' => [
						'callback' => '::hiddenFieldCallback',
						'wrapper' => $wrapper_id,
					],
				];			
			}
		}

		// Add the add user button to our form
		$form[ 'hide_users' ][ 'add_hidden' ] = [
			'#type' => 'submit',
			'#value' => $this->t('Add Hidden User'),
			'#name' => '_add_hidden',
			'#submit' => [ '::addOneHidden' ],
			'#ajax' => [
				'callback' => '::hiddenFieldCallback',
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
		$titles_count = $form_state->get( 'titles_count' );

		// If titles_count is null, we are loading the page for the first time
		if( $titles_count === null ) {

			// Load the config for users to be hidden
			$titles = json_decode( $config->get( 'titles' ) );
			
			// If there were no users set, set the value to 1 to show the empty row
			$titles_count = empty( $titles ) ? 0 : count( $titles );

			// Update the form state
			$form_state->set( 'titles_count', $titles_count );
		}

		// Get the html ID of the "edit-users" element
		$wrapper_id = Html::getUniqueId( 'edit-titles' );		

		// Display the hide titles form
		$form[ 'hide_titles' ] = [
			'#type' => 'details',
			'#title' => $this->t( 'Hidden Job Titles' ),
			'#prefix' => '<div id="'. $wrapper_id .'">',
			'#description' => $this->t( 'Users who have these titles will not appear in the public directory.' ),
			'#suffix' => '</div>',
		];

		// Set up the hide_titles user table
		$form[ 'hide_titles' ][ 'titles' ] = [
			'#type' => 'table',
			'#tree' => TRUE,
			'#header' => array(
				$this->t( 'Title' ),
				$this->t( '' ),
			),
		];

		// Loop through all of the titles
		for ($i = 0; $i < $titles_count; $i++) {

			// Ensure removed rows don't display
			if( $i === $form_state->get( 'remove_title_ids' ) ) {
				continue;
			}

			$form[ 'hide_titles' ][ 'titles' ][ $i ][ 'title' ] = [
				'#default_value' => ( $titles[ $i ]->title ?? '' ),
				'#size' => 50,
				'#type' => 'textfield',
			];
			
			// If there are more than one row, we need to show the remove button
			if( $titles_count > 0 ) {
				$form[ 'hide_titles' ][ 'titles' ][ $i ][ 'remove' ] = [
					'#type' => 'submit',
					'#name' => 'remove_title_ids_'.$i,
					'#value' => $this->t( 'Remove' ),
					'#submit' => ['::removeTitleCallback'],
					'#limit_validation_errors' => [],
					'#ajax' => [
						'callback' => '::titlesFieldCallback',
						'wrapper' => $wrapper_id,
					],
				];			
			}
		}

		// Add the add user button to our form
		$form[ 'hide_titles' ][ 'add_title' ] = [
			'#type' => 'submit',
			'#value' => $this->t('Add Hidden Job Title'),
			'#name' => '_add_hidden',
			'#submit' => [ '::addOneTitle' ],
			'#ajax' => [
				'callback' => '::titlesFieldCallback',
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
		$injections = $this->parseInjections( $form_state->getValue( 'users' ) );
		$hidden = $this->parseHidden( $form_state->getValue( 'hidden' ) );
		$titles = $this->parseTitles( $form_state->getValue( 'titles' ) );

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
			->save();

		parent::submitForm($form, $form_state);
	}



	/**
	 * Callback for both ajax account buttons.
	 *
	 * Selects and returns the fieldset with the names in it.
	 */
	public function injectionsFieldCallback(array &$form, FormStateInterface $form_state) {
		return $form[ 'injections' ];
	}



	/**
	 * Callback for both ajax account buttons.
	 *
	 * Selects and returns the fieldset with the names in it.
	 */
	public function hiddenFieldCallback(array &$form, FormStateInterface $form_state) {
		return $form[ 'hide_users' ];
	}



	/**
	 * Callback for both ajax account buttons.
	 *
	 * Selects and returns the fieldset with the names in it.
	 */
	public function titlesFieldCallback(array &$form, FormStateInterface $form_state) {
		return $form[ 'hide_titles' ];
	}



  	/**
  	 * Submit handler for the "add injection" button.
   	 *
   	 * Increments the max counter and causes a rebuild.
   	 */
	public function addOneInjection(array &$form, FormStateInterface $form_state) {
		$id_field = $form_state->get('injection_count');
		$add_button = $id_field + 1;
		$form_state->set( 'injection_count', $add_button );
		// Since our buildForm() method relies on the value of 'num_names' to
		// generate 'gtag_id' form elements, we have to tell the form to rebuild. If we
		// don't do this, the form builder will not call buildForm().
		$form_state->setRebuild();
	}
	


  	/**
  	 * Submit handler for the "add hidden" button.
   	 *
   	 * Increments the max counter and causes a rebuild.
   	 */
	public function addOneHidden(array &$form, FormStateInterface $form_state) {
		$id_field = $form_state->get('hidden_count');
		$add_button = $id_field + 1;
		$form_state->set( 'hidden_count', $add_button );
		// Since our buildForm() method relies on the value of 'num_names' to
		// generate 'gtag_id' form elements, we have to tell the form to rebuild. If we
		// don't do this, the form builder will not call buildForm().
		$form_state->setRebuild();
	}


	
  	/**
  	 * Submit handler for the "add title" button.
   	 *
   	 * Increments the max counter and causes a rebuild.
   	 */
	public function addOneTitle(array &$form, FormStateInterface $form_state) {
		$id_field = $form_state->get('titles_count');
		$add_button = $id_field + 1;
		$form_state->set( 'titles_count', $add_button );
		// Since our buildForm() method relies on the value of 'num_names' to
		// generate 'gtag_id' form elements, we have to tell the form to rebuild. If we
		// don't do this, the form builder will not call buildForm().
		$form_state->setRebuild();
	}



	/**
	 * Submit handler for the "remove injection" button.
	 *
	 * Decrements the max counter and causes a form rebuild.
	 */
	public function removeInjectionCallback(array &$form, FormStateInterface $form_state) {
		$removed_trigger = $form_state->getTriggeringElement();
		$injection_id = (int)substr($removed_trigger['#name'], strlen('remove_injection_ids_'));
		$form_state->set('remove_injection_ids', $injection_id);

		// Since our buildForm() method relies on the value of 'num_names' to
		// generate 'name' form elements, we have to tell the form to rebuild. If we
		// don't do this, the form builder will not call buildForm().
		$form_state->setRebuild();
	}



	/**
	 * Submit handler for the "remove hidden" button.
	 *
	 * Decrements the max counter and causes a form rebuild.
	 */
	public function removeHiddenCallback(array &$form, FormStateInterface $form_state) {
		$removed_trigger = $form_state->getTriggeringElement();
		$injection_id = (int)substr($removed_trigger['#name'], strlen('remove_hidden_ids_'));
		$form_state->set('remove_hidden_ids', $injection_id);

		// Since our buildForm() method relies on the value of 'num_names' to
		// generate 'name' form elements, we have to tell the form to rebuild. If we
		// don't do this, the form builder will not call buildForm().
		$form_state->setRebuild();
	}



	/**
	 * Submit handler for the "remove hidden" button.
	 *
	 * Decrements the max counter and causes a form rebuild.
	 */
	public function removeTitleCallback(array &$form, FormStateInterface $form_state) {
		$removed_trigger = $form_state->getTriggeringElement();
		$injection_id = (int)substr($removed_trigger['#name'], strlen('remove_title_ids_'));
		$form_state->set('remove_title_ids', $injection_id);

		// Since our buildForm() method relies on the value of 'num_names' to
		// generate 'name' form elements, we have to tell the form to rebuild. If we
		// don't do this, the form builder will not call buildForm().
		$form_state->setRebuild();
	}



	/**
	 * Parse the injected users into json so we can easily store it
	 */
	private function parseInjections( $injections ) {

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
}
