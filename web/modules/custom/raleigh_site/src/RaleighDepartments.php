<?php

namespace Drupal\raleigh_site;

use Drupal\Core\Entity\EntityTypeManagerInterface;
use Drupal\node\NodeInterface;

/**
 * Departments service.
 *
 * Provides a service to navigate the relationships between
 * nodes and departments.
 *
 * @package Drupal\raleigh_site\Service
 */
class RaleighDepartments {

  /**
   * The entity type manager.
   *
   * @var \Drupal\Core\Entity\EntityTypeManagerInterface
   */
  protected $entityTypeManager;

  /**
   * The ID of the department term.
   *
   * @var string
   */
  public static $DEPARTMENT_TERM_ID = '66';

  /**
   * Constructs a new RaleighDepartments object.
   *
   * @param \Drupal\Core\Entity\EntityTypeManagerInterface $entity_type_manager
   *   The entity type manager.
   */
  public function __construct(EntityTypeManagerInterface $entity_type_manager) {
    $this->entityTypeManager = $entity_type_manager;
  }

  /**
   * Finds the department for a given organizational unit node.
   *
   * @param \Drupal\node\NodeInterface $node
   *   The node to find the department for.
   *
   * @return \Drupal\node\NodeInterface|null
   *   The department node, or NULL if not found.
   */
  public function findOrgUnitDepartment(NodeInterface $node) {
    if ($node->bundle() !== 'organizational_unit') {
      return NULL;
    }
    if (
      !$node->field_organizational_unit_type->isEmpty() &&
      $node->field_organizational_unit_type->target_id === self::$DEPARTMENT_TERM_ID
    ) {
      return $node;
    }
    $referenced_entity = $node->field_organizational_unit->entity;
    if ($referenced_entity && $referenced_entity->id() !== $node->id()) {
      return $this->findOrgUnitDepartment($referenced_entity);
    }
    return NULL;
  }

  /**
   * Finds the department for a given node.
   *
   * @param \Drupal\node\NodeInterface $node
   *   The node to find the department for.
   *
   * @return \Drupal\node\NodeInterface|null
   *   The department node, or NULL if not found.
   */
  public function findDepartment(NodeInterface $node) {
    if ($node->bundle() === 'organizational_unit') {
      return $this->findOrgUnitDepartment($node);
    }

    // Check if node has a field_department field.
    if (!$node->hasField('field_department') || $node->field_department->isEmpty()) {
      return NULL;
    }

    return $node->field_department->entity;
  }

}
