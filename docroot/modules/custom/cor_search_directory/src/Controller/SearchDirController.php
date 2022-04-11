<?php

namespace Drupal\cor_search_directory\Controller;

use Drupal\Core\Controller\ControllerBase;

//Provides routes for the search and directory pages
class SearchDirController extends ControllerBase {
  //just return a simple page for now

  public function directory(){
//    $element = array(
//      '#markup' => "test"
//    );
//    return $element;
    return [
      '#theme' => 'directory_template'
    ];
  }

  public function search(){
//    $element = array(
//      '#markup' => "test"
//    );
//    return $element;
    return [
      '#theme' => 'search_template'
    ];
  }
}
