<?php

namespace Drupal\raleigh_gtranslate\Plugin\Block;

use Drupal\Core\Block\BlockBase;
use Drupal\Core\Config\ConfigFactoryInterface;
use Drupal\Core\Entity\EntityTypeManagerInterface;
use Drupal\Core\Plugin\ContainerFactoryPluginInterface;
use Drupal\Core\Url;
use Symfony\Component\DependencyInjection\ContainerInterface;
use Symfony\Component\HttpFoundation\RequestStack;

define('GTRANSLATE_URL', 'https://translate.google.com/translate');
define('SITE_LANGUAGE_CODE', 'en');

/**
 * Provides a block to display a scheduled alert.
 *
 * @Block(
 *   id = "raleigh_gtranslate_block",
 *   admin_label = @Translation("Raleigh GTranslate Widget"),
 * )
 */
class GoogleTranslationBlock extends BlockBase implements ContainerFactoryPluginInterface {

  /**
   * @var RequestStack
   */
  private $request;

  function __construct(array $configuration, $plugin_id, $plugin_definition, RequestStack $request) {
    parent::__construct($configuration, $plugin_id, $plugin_definition);
    $this->request = $request;
  }

  /**
   * {@inheritdoc}
   */
  public static function create(ContainerInterface $container, array $configuration, $plugin_id, $plugin_definition) {
    return new static(
      $configuration,
      $plugin_id,
      $plugin_definition,
      $container->get('request_stack')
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
    $build = [
      '#theme' => 'links',
      '#attributes' => [
        'class' => [
          'c-dialog__translation-list'
        ],
        'id' => 'c-dialog__translation-list',
      ],
      '#heading' => [
        'text' => t('Select Language'),
        'attributes' => [
          'id' => ['c-dialog__heading'],
        ]
      ],
    ];
    foreach ($this->getLanguages() as $langcode => $language) {
      $build['#links'][] = $this->buildLanguageLink($langcode);
    }
    return $build;
  }

  /**
   * Dynamically generates a Google Translate link based on the given language code
   * and the current page being viewed.
   *
   * @param $langcode
   *   A two-character language code.
   *
   * @return array
   *   A render array of the Google Translate link.
   */
  public function buildLanguageLink($langcode): array {
    $query['hl'] = SITE_LANGUAGE_CODE;
    $query['sl'] = SITE_LANGUAGE_CODE;
    $query['tl'] = $langcode;
    $query['u'] = $this->request->getCurrentRequest()->getUri();
    return [
      'title' => $this->getLanguages()[$langcode],
      'url' => Url::fromUri(GTRANSLATE_URL, ['query' => $query]),
    ];
  }

  /**
   * A hardcoded array of available languages from Google Translate,
   * as of September 15th, 2021.
   *
   * @return array
   *   The array of languages.
   */
  private function getLanguages(): array {
    return [
      'en' => 'English',
      'es' => 'Spanish',
      'zh' => 'Chinese (Simplified)',
      'zh-TW' => 'Chinese (Traditional)',
      'ar' => 'Arabic',
      'pt' => 'Portuguese',
      'ko' => 'Korean',
      'id' => 'Indonesian/Malaysian',
      'ja' => 'Japanese',
      'ru' => 'Russian',
      'fr' => 'French',
      'de' => 'German',
      'af' => 'Afrikaans',
      'sq' => 'Albanian',
      'am' => 'Amharic',
      'hy' => 'Armenian',
      'az' => 'Azerbaijani',
      'eu' => 'Basque',
      'be' => 'Belarusian',
      'bn' => 'Bengali',
      'bs' => 'Bosnian',
      'bg' => 'Bulgarian',
      'ca' => 'Catalan',
      'ceb' => 'Cebuano',
      'co' => 'Corsican',
      'hr' => 'Croatian',
      'cs' => 'Czech',
      'da' => 'Danish',
      'nl' => 'Dutch',
      'eo' => 'Esperanto',
      'et' => 'Estonian',
      'fi' => 'Finnish',
      'fy' => 'Frisian',
      'gl' => 'Galician',
      'ka' => 'Georgian',
      'el' => 'Greek',
      'gu' => 'Gujarati',
      'ha' => 'Hausa',
      'haw' => 'Hawaiian',
      'he' => 'Hebrew',
      'hi' => 'Hindi',
      'hmn' => 'Hmong',
      'ht' => 'Haitian Creole',
      'hu' => 'Hungarian',
      'is' => 'Icelandic',
      'ig' => 'Igbo',
      'ga' => 'Irish',
      'it' => 'Italian',
      'jv' => 'Javanese',
      'kn' => 'Kannada',
      'kk' => 'Kazakh',
      'km' => 'Khmer',
      'rw' => 'Kinyarwanda',
      'ku' => 'Kurdish',
      'ky' => 'Kyrgyz',
      'lo' => 'Lao',
      'lv' => 'Latvian',
      'lt' => 'Lithuanian',
      'lb' => 'Luxembourgish',
      'mk' => 'Macedonian',
      'mg' => 'Malagasy',
      'ms' => 'Malay',
      'ml' => 'Malayalam',
      'mt' => 'Maltese',
      'mi' => 'Maori',
      'mr' => 'Marathi',
      'mn' => 'Mongolian',
      'my' => 'Myanmar (Burmese)',
      'ne' => 'Nepali',
      'no' => 'Norwegian',
      'ny' => 'Nyanja (Chichewa)',
      'or' => 'Odia (Oriya)',
      'ps' => 'Pashto',
      'fa' => 'Persian',
      'pl' => 'Polish',
      'pa' => 'Punjabi',
      'ro' => 'Romanian',
      'sm' => 'Samoan',
      'gd' => 'Scots Gaelic',
      'sr' => 'Serbian',
      'st' => 'Sesotho',
      'sn' => 'Shona',
      'sd' => 'Sindhi',
      'si' => 'Sinhala (Sinhalese)',
      'sk' => 'Slovak',
      'sl' => 'Slovenian',
      'so' => 'Somali',
      'su' => 'Sundanese',
      'sw' => 'Swahili',
      'sv' => 'Swedish',
      'tl' => 'Tagalog (Filipino)',
      'tg' => 'Tajik',
      'ta' => 'Tamil',
      'tt' => 'Tatar',
      'te' => 'Telugu',
      'th' => 'Thai',
      'tr' => 'Turkish',
      'tk' => 'Turkmen',
      'uk' => 'Ukrainian',
      'ur' => 'Urdu',
      'ug' => 'Uyghur',
      'uz' => 'Uzbek',
      'vi' => 'Vietnamese',
      'cy' => 'Welsh',
      'xh' => 'Xhosa',
      'yi' => 'Yiddish',
      'yo' => 'Yoruba',
      'zu' => 'Zulu',
    ];
  }

}
