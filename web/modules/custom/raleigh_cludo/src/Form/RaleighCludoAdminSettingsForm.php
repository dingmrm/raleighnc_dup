<?php

namespace Drupal\raleigh_cludo\Form;

use Drupal\Component\Utility\Html;
use Drupal\Core\Form\ConfigFormBase;
use Drupal\Core\Form\FormStateInterface;

/**
 * Configure example settings for this site.
 */
class RaleighCludoAdminSettingsForm extends ConfigFormBase {

	/** 
	 * Config settings.
	 *
	 * @var string
	 */
	const SETTINGS = 'raleigh_cludo.settings';


	/** 
	 * {@inheritdoc}
	 */
	public function getFormId() {
		return 'raleigh_cludo_admin_settings';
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
	
		// Display our general settings form
		$form[ 'general' ] = [
			'#type' => 'details',
			'#title' => $this->t( 'General Settings' ),
			'#open' => $form_state->get( 'general' ),
			'#description' => $this->t( 'General Settings for Cludo across the site.' ),
		];

		$form[ 'general' ][ 'enable_cludo' ] = [
			'#type' => 'checkbox',
			'#title' => $this->t('Enable Cludo'),
			'#default_value' => $config->get( 'enable_cludo' ),
			'#description' => $this->t( 'Enable Cludo across the site.' ),
		];

		// Display assistant settings
		$form[ 'assistant' ] = [
			'#type' => 'details',
			'#title' => $this->t( 'Cludo Experience Settings' ),
			'#open' => $form_state->get( 'assistant' ),
			'#description' => $this->t( 'Settings for the Cludo Experience / Raleigh Assistant.' ),
		];

		$form[ 'assistant' ][ 'enable_cludo_assistant' ] = [
			'#type' => 'checkbox',
			'#title' => $this->t('Enable Cludo Experience'),
			'#default_value' => $config->get( 'enable_cludo_assistant' ),
			'#description' => $this->t( 'Enable the Raleigh Assistant on the site.' ),
		];	

		$form[ 'assistant' ][ 'right_rail' ] = [
			'#type' => 'text_format',
			'#title' => $this->t( 'Right Rail Override Text' ),
			'#format' => $config->get('right_rail.format') ?? 'full_html',
			'#default_value' => $config->get( 'right_rail.value' ) ?? '',
			'#description' => $this->t( 'This text will appear in the right rail of the assistant.' ),
		];

		$form[ 'assistant' ][ 'css' ] = [
			'#type' => 'textarea',
			'#title' => $this->t( 'CSS Overrides' ),
			'#default_value' => $config->get( 'css' ) ?? '',
			'#description' => $this->t( 'Override the default CSS for the Cludo Assistant.' ),
		];

		// Return our form
		return parent::buildForm($form, $form_state);
	}

	/** 
	 * {@inheritdoc}
	 */
  	public function submitForm(array &$form, FormStateInterface $form_state) {

		$cludoEnabled = $form_state->getValue('enable_cludo');

		$assistantEnabled = $form_state->getValue('enable_cludo_assistant');

		$rightRail = $form_state->getValue( 'right_rail' );

		$css = $form_state->getValue( 'css' );

		// Retrieve the configuration.
		$this->config(static::SETTINGS)

			// Set the submitted configuration setting.
			->set( 'right_rail.value', $rightRail[ 'value' ] )
			->set( 'right_rail.format', $rightRail[ 'format' ] )
			->set( 'enable_cludo', $cludoEnabled )
			->set( 'enable_cludo_assistant', $assistantEnabled )
			->set( 'css', $css )
			->save();

		// Trigger the parent submit form
		parent::submitForm($form, $form_state);
	}
}