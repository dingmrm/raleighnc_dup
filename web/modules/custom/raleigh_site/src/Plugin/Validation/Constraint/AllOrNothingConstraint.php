<?php

namespace Drupal\raleigh_site\Plugin\Validation\Constraint;

use Symfony\Component\Validator\Constraint;

/**
 * Checks that either all values are entered or not at all.
 *
 * @Constraint(
 *   id = "AllOrNothing",
 *   label = @Translation("All or Nothing", context = "Validation"),
 *   type = "string"
 * )
 */
class AllOrNothingConstraint extends Constraint {

  // The message that will be shown if the value is not all or nothing.
  public $notAllOrNothing = 'All values for %label must be defined, or none at all. You have only provided %count of %cardinality.';

}
