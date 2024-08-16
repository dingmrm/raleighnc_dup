# City of Raleigh - Site

## Table of Contents

- [Introduction](#introduction)
- [Update Hooks](#update-hooks)
- [Access rules](#access-rules)
- [Field Formatters](#field-formatters)
- [Validation Constraints](#validation-constraints)
- [Services](#services)

## Introduction
Provides general site customizations.

## Update Hooks
Most database update hooks are in the `raleigh_site.install` and `raleigh_site.post_update.php` files. These are functions that run once used to alter data, migrate data or set configuration during deployments.

## Access rules
`raleigh_site.module` provides custom node and field access rules that control access to updating specific nodes based on the user's department.

There are additional rules that allow users to only edit certain fields on `org_unit` nodes. See `raleigh_site_entity_field_access`

## Field Formatters
Field formatters provided by this module.

### Active Reference
Used to show a status of a referenced entity such as active or complete. This is used on Project nodes to show the status of various project phases.

### Rendered entity - media
Limits the amount of times a referenced media entity gets render. Presumably for performance reasons.

## Validation Constraints
Validation constraints provided by this module.

### All or Nothing
This constraints ensures that multi-value fields with a fixed number of values are either all filled or all empty. It essentially prevents saving nodes with partially filled multi-value fields.

## Services
Services provided by this module.

### `raleigh_site.twig_extension`
Provides the custom `|cor_date` Twig filter that formats dates in the AP style.

### `raleigh_site.departments`
Provides a utility functions to help determine the department on a given node.
