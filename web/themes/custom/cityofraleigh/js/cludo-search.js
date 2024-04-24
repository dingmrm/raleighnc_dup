var CludoSearch;

(function () {
  var cludoSettings = {
    customerId: 10000540,
    engineId: 10001333,
    enableRelatedSearches: true,
    searchUrl: '/site-search',
    language: 'en',
    searchInputs: ['cludo-search-form'],
    template: 'InlineBasic',
    focusOnResultsAfterSearch: true,
    type: 'inline'
  };
  CludoSearch = new Cludo(cludoSettings);
  CludoSearch.init();
})();
