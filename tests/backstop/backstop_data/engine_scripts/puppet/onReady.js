module.exports = async (page, scenario, vp) => {
  console.log('SCENARIO > ' + scenario.label);
  await require('./clickAndHoverHelper')(page, scenario);

  await page.evaluate(async () => {
    // How long should we wait until after an image has loaded
    // before capturing it.
    const BLAZY_ANIMATION_TIMEOUT = 1000;
    const FULL_TIMEOUT = 60000;

    console.log('Force load Blazy images');

    return new Promise((res, rej) => {
      let lazyCount;

      setTimeout(() => {
        console.log('Unable to load images in time... aborting.');
        res();
      }, FULL_TIMEOUT);

      const triggerLoad = resolver => {
        // Give the browser a chance to replace and animate in images.
        setTimeout(() => {
          resolver();
        }, BLAZY_ANIMATION_TIMEOUT);
      }

      // Force Blazy images to load.
      const onBlazyLoad = event => {
        const target = event.target;
        target.parentElement.classList.remove('is-b-loading', 'media--loading');
        lazyCount--;
        target.removeEventListener('load', onBlazyLoad);
        if (lazyCount === 0) {
          console.log('All images loaded!');
          triggerLoad(res);
        } else {
          console.log(`Unloaded images: ${lazyCount}`);
        }
      };

      if (typeof Blazy !== 'undefined') {
        const imagesToLoad = document.querySelectorAll('.blazy img');
        console.log({ imagesToLoad, Blazy })
        lazyCount = imagesToLoad.length;
        if (lazyCount === 0) {
          console.log('No Blazy images found... moving on.');
          triggerLoad(res);
        } else {
          console.log(`Blazy images found: ${lazyCount}`);
          imagesToLoad.forEach(el => el.addEventListener('load', onBlazyLoad));
          const blazy = new Blazy();
          blazy.load(imagesToLoad);
        }
      } else {
        console.log('No Blazy instance found... moving on.');
        triggerLoad(res);
      }
    });
  })
};
