<?php

namespace Drupal\autocomplete_alter\Controller;

use Drupal\Core\KeyValueStore\KeyValueStoreInterface;
use Drupal\autocomplete_alter\EntityAutocompleteAlterMatcher;
use Symfony\Component\DependencyInjection\ContainerInterface;
use Drupal\system\Controller\EntityAutocompleteController;

class EntityAutoCompleteAlterController extends EntityAutocompleteController {

  /**
   * The autocomplete matcher for entity references.
   */
  protected $matcher;

  /**
   * {@inheritdoc}
   */
  public function __construct(EntityAutocompleteAlterMatcher $matcher, KeyValueStoreInterface $key_value) {
    $this->matcher = $matcher;
    $this->keyValue = $key_value;
  }

  /**
   * Replace Cores AutoComplete Matcher with Custom.
   */
  public static function create(ContainerInterface $container) {
    return new static(
      $container->get('autocomplete_alter.autocomplete_matcher'),
      $container->get('keyvalue')->get('entity_autocomplete')
    );
  }

}
