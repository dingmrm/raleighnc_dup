<?php

namespace Drupal\cor_search_directory\Plugin\Block;

use Drupal\Component\Serialization\Json;
use Drupal\Core\Block\BlockBase;
use Drupal\Core\Form\FormStateInterface;
use Drupal\Core\Link;
use Drupal\Core\Plugin\ContainerFactoryPluginInterface;
use Drupal\Core\Url;
use GuzzleHttp\ClientInterface;
use Symfony\Component\DependencyInjection\ContainerInterface;

/**
 * Provides a cludo: popular search terms block.
 *
 * @Block(
 *   id = "cor_search_directory_cludo_popular_search_terms",
 *   admin_label = @Translation("Cludo: Popular Search Terms"),
 *   category = @Translation("Search")
 * )
 */
class CludoPopularSearchTermsBlock extends BlockBase implements ContainerFactoryPluginInterface {

  /**
   * The HTTP client.
   *
   * @var \GuzzleHttp\ClientInterface
   */
  protected $httpClient;

  /**
   * Cludo url.
   *
   * @var string
   */
  protected static $url = 'https://api-us1.cludo.com/api/v3/10000540/10001333/statistics/ClickCounts';

  /**
   * Cludo basic auth header.
   *
   * @var string
   */
  protected static $basicAuth = 'Basic MTAwMDA1NDA6NmQ2YjEwYzNkMDNkNDc2YmJkMzcyYzdlOWJmMTdkNGE=';

  /**
   * Constructs a new CludoPopularSearchTermsBlock instance.
   *
   * @param array $configuration
   *   The plugin configuration, i.e. an array with configuration values keyed
   *   by configuration option name. The special key 'context' may be used to
   *   initialize the defined contexts by setting it to an array of context
   *   values keyed by context names.
   * @param string $plugin_id
   *   The plugin_id for the plugin instance.
   * @param mixed $plugin_definition
   *   The plugin implementation definition.
   * @param \GuzzleHttp\ClientInterface $http_client
   *   The HTTP client.
   */
  public function __construct(array $configuration, $plugin_id, $plugin_definition, ClientInterface $http_client) {
    parent::__construct($configuration, $plugin_id, $plugin_definition);
    $this->httpClient = $http_client;
  }

  /**
   * {@inheritdoc}
   */
  public static function create(ContainerInterface $container, array $configuration, $plugin_id, $plugin_definition) {
    return new static(
      $configuration,
      $plugin_id,
      $plugin_definition,
      $container->get('http_client')
    );
  }

  /**
   * {@inheritdoc}
   */
  public function defaultConfiguration() {
    return [
      'limit' => 5,
    ];
  }

  /**
   * {@inheritdoc}
   */
  public function blockForm($form, FormStateInterface $form_state) {
    $form['limit'] = [
      '#type' => 'number',
      '#title' => $this->t('Limit'),
      '#default_value' => $this->configuration['limit'],
    ];
    return $form;
  }

  /**
   * {@inheritdoc}
   */
  public function blockSubmit($form, FormStateInterface $form_state) {
    $this->configuration['limit'] = $form_state->getValue('limit');
  }

  /**
   * Fetches the clickCount from the Cludo API.
   *
   * See https://docs.cludo.com/#statistics_clickcounts.
   *
   * @return array
   *   An array of the most popular click targets from past search results.
   */
  protected function fetchClickCount() {
    $options = [
      'headers' => [
        'Content-Type' => 'application/json',
        'Authorization' => self::$basicAuth,
      ],
      'query' => [
        'from' => date(DATE_ATOM, strtotime('-1 month')),
        'to' => date(DATE_ATOM),
        'limit' => $this->configuration['limit'],
      ],
      // Wait 10s. for a connection and 15s for a response.
      // Otherwise Drupal will timeout after 30s.
      'connect_timeout' => 10,
      'timeout' => 15,
    ];

    $data = $this->httpClient->request('GET', self::$url, $options);
    $items = Json::decode($data->getBody()->getContents());
    return isset($items['items']) ? $items['items'] : [];
  }

  /**
   * {@inheritdoc}
   */
  public function build() {

    $results = [];

    try {
      $popularPages = $this->fetchClickCount();
      foreach ($popularPages as $page) {
        $results[] = Link::fromTextAndUrl($page['title'], Url::fromUri($page['clickTarget']))->toRenderable();
      }
    }
    catch (\Throwable $th) {
      $results[] = [
        '#markup' => t('Unable to load results'),
      ];
    }

    $build['content'] = [
      '#theme' => 'popular_results',
      '#label' => t('Popular Results'),
      '#results' => $results,
      '#cache' => [
        // Cache results for 24hrs.
        'max_age' => 86400,
      ]
    ];

    return $build;
  }

}
