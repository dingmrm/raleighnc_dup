<?php

namespace Drupal\raleigh_site\Plugin\Validation\Constraint;

use Symfony\Component\Validator\Constraint;
use Symfony\Component\Validator\ConstraintValidator;

/**
 * Validates the AllOrNothing constraint.
 */
class AllOrNothingConstraintValidator extends ConstraintValidator {

  /**
   * {@inheritdoc}
   */
  public function validate($value, Constraint $constraint) {

    if ($value->isEmpty()) {
      return;
    }

    $cardinality = $value->getFieldDefinition()->getFieldStorageDefinition()->getCardinality();
    $count = count($value->getValue());

    if ($count != $cardinality) {
      $this->context->addViolation($constraint->notAllOrNothing, [
        '%label' => $value->getFieldDefinition()->getLabel(),
        '%count' => $count,
        '%cardinality' => $cardinality,
      ]);
    }
  }
}
