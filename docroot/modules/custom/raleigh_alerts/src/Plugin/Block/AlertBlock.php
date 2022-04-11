<?php

namespace Drupal\raleigh_alerts\Plugin\Block;

use Drupal\Core\Block\BlockBase;
use Drupal\Core\Cache\Cache;
use Drupal\Core\Config\ConfigFactoryInterface;
use Drupal\Core\Entity\EntityTypeManagerInterface;
use Drupal\Core\Plugin\ContainerFactoryPluginInterface;
use Symfony\Component\DependencyInjection\ContainerInterface;

/**
 * Provides a block to display a scheduled alert.
 *
 * @Block(
 *   id = "raleigh_alert_block",
 *   admin_label = @Translation("Raleigh Sitewide Alert"),
 * )
 */
class AlertBlock extends BlockBase implements ContainerFactoryPluginInterface {

  /**
   * Stores the configuration factory.
   *
   * @var \Drupal\Core\Config\ConfigFactoryInterface
   */
  protected $configFactory;

  /**
   * Stores the entity type manager.
   *
   * @var \Drupal\Core\Entity\EntityTypeManagerInterface
   */
  protected $entityTypeManager;

  /**
   * Creates a AlertBlock instance.
   *
   * @param array $configuration
   *   A configuration array containing information about the plugin instance.
   * @param string $plugin_id
   *   The plugin_id for the plugin instance.
   * @param mixed $plugin_definition
   *   The plugin implementation definition.
   * @param \Drupal\Core\Config\ConfigFactoryInterface $config_factory
   *   The factory for configuration objects.
   * @param \Drupal\Core\Entity\EntityTypeManagerInterface $entity_type_manager
   *   The entity type manager.
   */
  public function __construct(array $configuration, $plugin_id, $plugin_definition, ConfigFactoryInterface $config_factory, EntityTypeManagerInterface $entity_type_manager) {
    parent::__construct($configuration, $plugin_id, $plugin_definition);
    $this->configFactory = $config_factory;
    $this->entityTypeManager = $entity_type_manager;
  }

  /**
   * {@inheritdoc}
   */
  public static function create(ContainerInterface $container, array $configuration, $plugin_id, $plugin_definition) {
    return new static(
      $configuration,
      $plugin_id,
      $plugin_definition,
      $container->get('config.factory'),
      $container->get('entity_type.manager')
    );
  }

  /**
   * {@inheritdoc
   */
  public function getCacheMaxAge() {
    return 0;
  }

  /**
   * {@inheritdoc}
   */
  public function build() {
    $build = [];
    if ($alerts = raleigh_alerts_get_alert()) {
      $storage = \Drupal::getContainer()->get('entity_type.manager')->getStorage('node');
      // Alert is a paragraph entity.
      foreach($alerts as $alert) {
        if ($alert->hasField('field_sitewide_alert') && !$alert->field_sitewide_alert->isEmpty()) {
          $alert_node = $storage->load($alert->field_sitewide_alert->target_id);
          $view_builder = $this->entityTypeManager->getViewBuilder('node');
          $build[] = $view_builder->view($alert_node, 'featured_small');
        }

      }
    }
    // Force the AlertBlock to rebuild when nodes are updated.
    $build[0]['#cache']['tags'][] = 'node_list';
    return $build;
  }

}
