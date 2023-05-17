<?php

/**
 * Carried over from cor_search_directory module
 */

namespace Drupal\raleigh_directory\Controller;

use Drupal\Core\Controller\ControllerBase;

//Provides routes for the search and directory pages
class SearchDirController extends ControllerBase {

	// Return a simple page
	public function directory(){
		return [
			'#theme' => 'directory_template'
		];
	}

	// Return a simple page
	public function search(){
		return [
			'#theme' => 'search_template'
		];
	}
}
