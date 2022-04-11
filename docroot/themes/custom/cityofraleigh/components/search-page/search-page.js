(function ($) {
  // These search results get refreshed from cludo so we need to
  // re-insert the archive link if it does't exist.
  setInterval(function(){

    if ($('#cludo-search__sidebar').length >= 1 && $('#wayback-link').length <= 0) {
      const archiveCTA = $(`
      <div class="c-search-page__section">
        <div id="wayback-link" class="o-layout-inset--tight t-sky  c-archive-cta">
          <h2 class="c-section-header__heading cor-search-tools-header">Explore Our Archive</h2>
          <p>
          <a href='https://wayback.archive-it.org/2870/*/https:/www.raleighnc.gov/'>View our site by past weeks</a>
          </p>
        </div>
      </div>
      `);
      $('#cludo-search__sidebar').append(archiveCTA);
    }
  },1000);
})(jQuery);
