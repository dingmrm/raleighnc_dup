<?php

namespace Drupal\mediumfield\Plugin\Field\FieldWidget;

use Drupal;
use Drupal\Core\Field\FieldItemListInterface;
use Drupal\Core\Field\WidgetBase;
use Drupal\Core\Form\FormStateInterface;

/**
 * Plugin implementation of the 'AddressDefaultWidget' widget.
 *
 * @FieldWidget(
 *   id = "AddressDefaultWidget",
 *   label = @Translation("Document Select"),
 *   field_types = {
 *     "Address"
 *   }
 * )
 */
class AddressDefaultWidget extends WidgetBase {

  /**
   * Define the form for the field type.
   * 
   * Inside this method we can define the form used to edit the field type.
   * 
   * Here there is a list of allowed element types: https://goo.gl/XVd4tA
   */
  public function formElement(
    FieldItemListInterface $items,
    $delta, 
    Array $element, 
    Array &$form, 
    FormStateInterface $formState
  ) {
    $element['#attached']['library'][] = 'mediumfield/scripts';


        $attributesNameInput['class'] = array('cor-spdf-documentName');

        $attributesLocInput['class'] = array('cor-spdf-documentLocation');
     
        //button attributes
        $attributes['class'] = array('test','button','button--primary');
    //    $attributes['onclick'] = array("alert('hi')");
        $attributes['type'] = array('button');
        $attributes['id'] = array('document-window-launcher');

        //hidden field attributes
        $hiddenAttributeValue = \Drupal::service('extension.list.module')->getPath('field_example');
        $hiddenAttributeValue = $hiddenAttributeValue . "/application/base.php";
        $hiddenAttributes['value'] = array($hiddenAttributeValue);
        $hiddenAttributes['class'] = "launch-site-url";


    // Street

    $element += [
      "#type" => 'fieldset',
    ];


    $element['name'] = [
      '#type' => 'textfield',
      '#title' => t('Name'),
      '#attributes' => $attributesNameInput,
      // Set here the current value for this field, or a default value (or 
      // null) if there is no a value
      '#default_value' => isset($items[$delta]->name) ? 
          $items[$delta]->name : null,
      '#empty_value' => '',
      '#placeholder' => t('Name'),
      // "#disabled" => TRUE,
    ];

    // City

    $element['location'] = [
      '#type' => 'textfield',
      "#attributes" => $attributesLocInput,
      '#title' => t('Location'),
      '#default_value' => isset($items[$delta]->location) ? 
          $items[$delta]->location : null,
      '#empty_value' => '',
      '#placeholder' => t('Location'),
      // "#disabled" => TRUE,
    ];


    $element['trigger_button']= [
      '#type' => 'html_tag',
        '#tag' => 'button',
        '#attributes' => $attributes,
        '#value' => "Find Document",
      ];

    $element['hidden_field'] = [
      '#type' => 'hidden',
      '#attributes' => $hiddenAttributes
    ];
    return $element;
  }

} // class


