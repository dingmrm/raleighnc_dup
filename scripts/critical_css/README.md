## Critical CSS

The `criticalCSS` script was developed to generate critical CSS files for certain pages that get a high amount of traffic, and/or very heavy. This script works in conjunction with the [Critical CSS](https://www.drupal.org/project/critical_css) Drupal module. The script works by loading pages, defined in `criticalCSS.js`, in a headless browser. It then calculates which styles are needed to render the "above-the-fold" elements of the page and saves these to the defined stylesheet in the `docroot/themes/custom/cityofraleigh/critical-css` folder. When Drupal renders a page, the Critical CSS module looks for any files in this folder that match the given page. If it finds a match, the contents of the stylesheet are injected into the page as inline styles. This allows the browser to style these "above-the-fold" elements immediately without having to fetch an external stylesheet.

It's important to note that these critical css stylesheets are not generated automatically. They must be manually generated anytime styling, particularly in the header is changed. Otherwise you may end up in a situation in which the newly updated styles are overriden by the stale Critical CSS styles.

### Getting Started

## Installation
To install the script dependencies, run the following from this directory.

```
npm install
```
## Generating new stylesheets

Run the following command to generate the critical CSS for the defined pages from within this `crticial_css` directory. Note that this script is coded to scrape styles from a local `https://raleighnc.ddev.site` environment.

```
npm run criticalCSS
```

To override the domain, you can set the `DOMAIN` environment variable. For example, to scrape from a different domain, run the following command:

```
DOMAIN=https://qa-raleighnc.pantheonsite.io npm run criticalCSS
```

## Adding new pages
If you need to generate a CSS file for additional pages, you'll have to append an object that contains the following properties `src` and `dist` to the `pages` array in `criticalCSS.js`.

**Example:**

```javascript
const pages = [
  {
    src: '/',
    dest: 'front.css'
  }
];
```
