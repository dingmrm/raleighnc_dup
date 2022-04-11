# City of Raleigh Theme

## Folder Structure
```
├── README.md                       // This file
├── build                           // Compiled CSS and JS assets.
├── cityofraleigh.breakpoints.yml   // Drupal breakpoints for responsive images
├── cityofraleigh.info.yml          // Theme definition
├── cityofraleigh.layouts.yml       // Drupal layout definitions
├── cityofraleigh.libraries.yml     // Drupal library definitions
├── cityofraleigh.theme             // PHP functions and hooks
├── cityofraleigh.ui_patterns.yml   // Drupal UI patterns (not used)
├── components                      // Reusable UI components src files
├── config.js                       // Build Tools configuration
├── fonts                           // Static webfont assets
├── gulp-tasks                      // Gulp task definitions
├── gulpfile.js                     // Gulp entry file
├── images                          // Static image assets
│   └── icons                       // Static SVG Icon assets
├── js
├── libraries                       // Non-component CSS and JS src files
│   ├── ...
│   ├── global                      // CSS and JS loaded globally on every page
│   └── ...
├── logo-footer.svg                 // Footer logo
├── logo.svg                        // Header logo
├── node_modules                    // NPM dependencies
├── package-lock.json               // NPM package lock file
├── package.json                    // NPM project defenitions
├── partials                        // Shared SCSS settings, mixins and functions
├── screenshot.png                  // Theme screenshot
├── templates                       // Drupal theme twig templates
└── vendor                          // 3rd Party static CSS and JS assets
```

# Drupal 8 themes
The theming experience in Drupal 8 has improved a good deal, thanks in part to the adoption of the [Twig](https://twig.symfony.com/) templating engine, the new [Libraries system](https://www.drupal.org/node/2216195) and the use of [YAML files](https://www.drupal.org/docs/8/theming-drupal-8/drupal-8-theme-folder-structure) for configuration.

## Development Workflow
The development process includes creating and modifying templates and libraries -- bundles of `.css` and `.js` files. Source `.scss` and `.js` files are run through a [Gulp](https://gulpjs.com/) build process.  This allows developers to utilize SCSS language features for styles and ES6+ for scripts. More on this build process below.

## Libraries
In Drupal 8, we have to register any static CSS and JS assets as libraries if we want to them to our site. Once defined, libraries need to be attached where needed.

### Defining Libraries
See the [Libraries Documentation](https://www.drupal.org/node/2216195) for more information on defining libraries or view the `cityofraleigh.libraries.yml` file for tons of examples.

### Attaching Libraries
One of the greatest benefits of the library system is the ability to load libraries as-needed. This has huge performance benefits which will lead to better search engine results and, more importantly, a better user experience. It also allows us to take advantage of performance boosting tools such as [Advanced Aggregation](https://www.drupal.org/project/advagg).

In rare cases, libraries can be attached globally with the `libraries` property of the `cityofraleigh.info.yml` file. Libraries attached in this way get loaded on every single page regardless of whether or not they are required. For example, we wouldn't want to load the Slick.js scripts and styles on pages that don't have slideshows. This would be a waste of network bandwidth and needlessly cause the page to load slower.

A better approach would be to [attach a library](https://www.drupal.org/docs/8/creating-custom-modules/adding-stylesheets-css-and-javascript-js-to-a-drupal-8-module#attaching) via a preprocess function, view alter hook, render array or, more commonly, directly in the appropriate template via the `{{ attach_library() }}` [twig macro](https://www.drupal.org/docs/8/creating-custom-modules/adding-stylesheets-css-and-javascript-js-to-a-drupal-8-module#twig).

For Example:
```twig
// From components/breadcrumbs/breadcrumbs.twig
{{ attach_library('cityofraleigh/breadcrumbs') }}
```
In this example the CSS for breadcrumbs is only attached to the page when the breadcrumbs template renders the HTML that the styles apply to.

### Configuration
In some instances, you may need to edit site configuration in order to get achieve a certain results -- such as configuring display settings for a particular content type and view mode, or creating a new image style.  To keep your local changes in sync with configuration across various environments including production and other developer's, it is important to follow the correct configuration management workflow. This means configuring changes in your local development environment, exporting that configuration to code then pushing your code via GIT.

The correct process for keeping configuration in sync is as follows:
1. Before making any configuration changes locally, run the following commands to pull down and import any new changes. This will ensure you do not overwrite anyone else's changes when you export your own.
```bash
git pull
drush cim && drush cr
```
2. Make the required configuration changes
3. Export your changes to code
```
drush cex
```
4. Commit your changes to git as normal
5. Push your changes
```
git push
```



## Supporting Modules
The cityofraleigh theme makes liberal use of some supporting modules that add useful filters and macros to Twig. See their respective project pages for more information.
1. [Twig Tweak](https://www.drupal.org/project/twig_tweak)
1. [Twig Field Value](https://www.drupal.org/project/twig_field_value)
1. [Twig Vardumper](https://www.drupal.org/project/twig_vardumper) (For Development Use)


# Build Tools
As mentioned above, the src files for this theme are compiled into production files via a [Gulp](https://gulpjs.com) based build process. CSS is compiled via [node-sass](https://github.com/sass/node-sass). JS is compiled via [Browserify](http://browserify.org/) and [Babel](https://babeljs.io/).

## Installation
Before proceeding with the installation, it is recommended that you use [nvm](https://github.com/creationix/nvm) to help ensure everyone on the project is using a consistent version of node.js.

1. If you don't have nvm installed, follow these [instructions](https://github.com/creationix/nvm#install-script). Windows users may need to use [nvm-windows](https://github.com/coreybutler/nvm-windows) instead.
1. `nvm install` This will install the version of Node that's defined in `.nvmrc`
1. `nvm use` This will set the correct version of node.js by checking this project's `.nvmrc` file.
1. `npm install` This installs all the correct packages for this project.
1. `cp config/index.default.js config/index.js` Creates a configuration file
1. Open up the newly created config/index.js file and replace the siteRoot & themeDir variables are set according to your project and make other adjustments as needed.

*note: nvm should be the only global dependencies required for this project*


## Usage
At the beginning of each development session, it's recommended to run `nvm use` to ensure you are developing with the correct version of node.

```bash
nvm use
```

Alternatively, you can install [AVN](https://github.com/wbyoung/avn) which will automatically switch to the correct node version each time you cd into the theme directory.

### Development
To compile CSS and JS run the following command.

```bash
npm run compile
```

To automatically watch CSS and JS source files for changes and compile, run:

```bash
npm run compile:watch
```

To cancel the watch process, type `Ctrl+c`


To create a [Browsersync](https://www.browsersync.io/) proxy server, run:

```bash
npm run compile:serve
```

Browsersync assumes your local server is running at `localhost:8080` by default. You can override this by passing the `proxy` argument to the task command. For example:

```bash
npm run compile:serve -- --proxy="raleighnc.test"
```

See `./gulp-tasks/browser-sync.js` for more options that can be passed in.

To cancel the browsersync server, type `Ctrl+c`

### CSS
To compile only CSS run the following command.

```bash
npm run css
```

To automatically compile CSS when files are changed, run:

```bash
npm run css:watch
```


### JS
To compile JS run the following command.

```bash
npm run js
```

To automatically compile JS when files are changed, run:

```bash
npm run js:watch
```

To cancel the watch process, type `Ctrl+c`

# Components
The City of Raleigh theme makes heavy use of components -- concrete reusable UI elements. In this context, a component is a folder containing HTML (.twig templates), JS and CSS (.scss).  Components allow developers to co-locate related source files in a single place so they can be easily found and referenced.

## Why components?
Let's say you have a call-to-action component that renders an image, heading, text and a link. You want to use this component in different places throughout your site. Depending on the page and context, the content for a call-to-action may be coming from any different number of entities  -- Paragraphs, Nodes or Blocks, for example. To use this component across different entities, you would traditionally need to create different templates for each entity that mimic the same markup with the same classes but with data from different entities, fields or variables. You also might need to spread the classes across various field templates and preprocess functions to get the desired effect.

This intertwined use of templates can gets hard to manage if you decide to change the component markup or styles across the board. You have to search all over the theme to see where the markup is defined and where the classes are applied.

Components simplify this by separating the UI (View) from the Data (Model).

### Model-View-Presenter pattern
This method of theming follows the [Model-View-Presenter (MVP)](https://en.wikipedia.org/wiki/Model%E2%80%93view%E2%80%93presenter) pattern. It allows developers to build the user interface in a way that is agnostic of the underlying Drupal architecture.  In a component based theme Drupal entities are the _Model_, Drupal theme hook-based templates (ie. `node.html.twig`) are the _Presenters_ and components are the _Views_. In this approach, the Drupal twig templates simply serve as a method of passing the correct variables to the component.

In this manner, a node template will likely not directly output any of its own markup, but simply pass values to a component via the twig `{% include '...' %}` statements.

Here is an example of an Alert content type leveraging the teaser component

```twig
{% include '@cityofraleigh-components/teaser/teaser.twig' with {
  title: label,
  title_url: url,
  attr: attributes,
  dateline: node.getCreatedTime()|date('M j, Y'),
  type: content.field_alert_type|field_value,
  modifiers: ['listing', 'alert']
} only %}
```

...and here is a similar use for the Event content type

```twig
{% include '@cityofraleigh-components/teaser/teaser.twig' with {
  title: label,
  title_url: url,
  attr: attributes,
  dateline: node.getCreatedTime()|date('M j, Y'),
  image: content.field_image_primary|field_value,
  modifiers: ['small']
} only %}
```

They are very similar. The only difference in this case are the modifiers being passed in. Modifiers are slightly different versions of the same component. More on that in the CSS section.

## Creating new components
Creating a new component is simple.
1. Create a folder in components then add one or more of the following files depending on your needs. Most components include a twig and scss file.
   1. `widget-name.component.scss`
   1. `widget-name.js`
   1. `widget-name.twig`
1. Register your CSS and JS assets with Drupal as libraries in the `cityofraleigh.libraries.yml` file
```yaml
# Component Name
widget-name:
  css:
    component:
      build/components/widget-name/widget-name.component.css: {}
  js:
    build/components/widget-name/widget-name.js: {}
  dependencies:
    - core/jquery
```
1. In your twig file, attach your newly defined library. This ensures that each time this template is rendered on the page, the appropriate CSS and JS is included.
```twig
{{ attach_library('cityofraleigh/widget-name') }}
...
```
1. Optionally use the `component.attributes` macro to your root html element. This will add the base class to your component and generate any modifier classes based on the modifiers passed in.
```twig
{% import '@cityofraleigh-components/component.twig' as component %}

<div {{ component.attributes('c-widget-name', modifiers, attr) }}>
  {{ exampleProp1 }}
  {{ exampleProp2 }}
</div>
```

## Using components
The components folder is namespaced as `@cityofraleigh-components` so you can reference your component twig files throughout the them.

```twig
{% include '@cityofraleigh-components/widget-name/widget-name.twig' with {
  exampleProp1: 'foo',
  exampleProp2: 'bar',
  modifiers: ['large', 'primary']
} only %}
```

# CSS
All CSS is written in `.scss` files and compiled via `node-sass` and the `gulp` build pipeline mentioned above.

## Coding standards
CSS should be written in such a way that follows the standards set in the included `scss-lint.yml` file. These standards generally follow the [Drupal CSS formatting guidelines](https://www.drupal.org/docs/develop/standards/css/css-formatting-guidelines) with adjusted rules to apply to `.scss.` The [Sass Lint](https://marketplace.visualstudio.com/items?itemName=glen-84.sass-lint) extension for [VSCode](https://code.visualstudio.com/) or a similar extension for your IDE of choice is highly recommended to help adhere to these guidelines while developing.

## Naming conventions
CSS classes used in the theme should follow a namespaced [BEM](http://getbem.com/naming/) naming convention as much as possible.

### Namespaced classes
We've adopted the `object`, `component` and `theme` concepts from [Harry Robert's](https://csswizardry.com) [namespaced](https://csswizardry.com/2015/03/more-transparent-ui-code-with-namespaces/) approach to CSS is a method of scoping CSS classes so styles are less likely to bleed into areas where they are not intended to be used.

#### Objects
Classes prefixed with `o-`.

Object classes are used primarily for layout. These classes provide reusable and predictable padding, margins etc. and are intended to be mixed and matched on any HTML element to get the desired effect.

For Example:
```scss
.o-layout-v-inset--top {
  padding-top: rem(30px);
}

.o-layout-v-inset--bottom {
  padding-bottom: rem(15px);
}
```

#### Components
Classes prefixed with `c-`.

For Example:
```scss
.c-dateline {
  @include fs(label);
  @include lh(0);
  color: $black-midnight-60;
  font-family: $ff-sans;
  font-weight: $fw-medium;
  letter-spacing: (2 / 15) + em;
  margin: 0;
  position: relative;
  text-transform: uppercase;
}

.c-dateline--small {
  @include fs(title);
}

.c-dateline--ruled {
  padding-bottom: (10 / 15) + em;

  &::after {
    background-color: $black-midnight-60;
    bottom: 0;
    content: "";
    height: 2px;
    left: 0;
    position: absolute;
    width: rem(60px);
  }
}
```

#### Theme
Classes prefixed with `t-`

Theme classes are used to apply different color schemes to components or regions on the page. This allows developers to provide components varying levels of visual emmphasis while maintaining consistent size and layout.

```scss
.t-forest {
  background-color: $green-forest;
  color: $white;

  a:not([class]) {
    color: $white;
  }

  .icon {
    path {
      fill: $green-light;
    }
  }
}
```

## Partials
As this is a Sass based theme with many output (or destination) files, consistency is provided via a singular partial file. This file provides useful variables, functions and mixins. Partials can be found and edited in the theme's root `/partials` folder.

## Usage
The partials file can be included at the top of any `.scss` file in the theme with a simple import statement.

```scss
@import "_partials";
```

### Colors
Color definitions can be found in `partials/settings/_colors.scss`. These named color variables follow what is defined in the City of Raleigh style guide.

### Breakpoints
Media query definitions can be found in `partials/settings/_breakpoints.scss`.

These are defined as a sass map (`$breakpoints`) of key value pairs in which the keys are named breakpoints (`none`, `small`, `large` etc.) and the values are min-widths pixel values (`0`, `600`, `992`, etc.)

Breakpoint values can be used with the breakpoint `bp()` mixin to output media min-width, max-width and range media-queries. These pixel values are converted to `em` units for improved accessibility.

```scss
// @media (min-width: 48em) { ... }
@include bp(medium) {
  // ...
}

// @media (max-width: 47.9375em) { ... }
@include bp(none large) {
  // ...
}

// @media (min-width: 48em) and (max-width: 87.4375em) { ... }
@include bp(medium x-large) {
  // ...
}
```

### Typography
Font size, families and line-height definitions can be found in `partials/settings/_typography.scss`.

Font sizes are defined as a typographic scale (`$font_sizes`) of pixel values at different breakpoints (`none`, `small`, `large` etc.). These values can then be applied using the `fs()` mixin. This mixin outputs font-size declarations at the appropriate breakpoints, based on the typographic scale -- converting them to `rem` units to allow for global scaling of the page.

```scss
h2 {
  @include fs(h2);
}
```
results in
```css
h2 {
  font-size: 1.33333rem;
}

@media (min-width: 37.5em) {
  h2 {
    font-size: 1.66667rem;
  }
}
```

### Icons
As mentioned in the icons section below, icons can be included as data uri background-images using the `inline-svg()` mixin.

```scss
[href*="facebook.com"] {
  &:before {
    background-image: inline-svg('<svg width="24" height="24" xmlns="http://www.w3.org/2000/svg"><path d="M9.00001574 24.0000629V13.0000341h-3V9.0000236h3V5.50001442C9.00001574 2.66667366 10.777806 0 15.0000393 0c1.6944489 0 3.0000079.2222228 3.0000079.2222228l-.1666671 3.77778769H15.25004c-1.5277818 0-1.7500046.83333552-1.7500046 2.00000525V9.0000236h4.5000118l-.3055564 4.0000105h-4.1944554v11.0000288H9.00001574z" fill="#FFFFFF" fill-rule="nonzero"/></svg>');
  }
}
```
results in
```css
[href*="facebook.com"]:before {
  background-image: url("data:image/svg+xml,%3Csvg%20width%3D%2224%22%20height%3D%2224%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M9.00001574%2024.0000629V13.0000341h-3V9.0000236h3V5.50001442C9.00001574%202.66667366%2010.777806%200%2015.0000393%200c1.6944489%200%203.0000079.2222228%203.0000079.2222228l-.1666671%203.77778769H15.25004c-1.5277818%200-1.7500046.83333552-1.7500046%202.00000525V9.0000236h4.5000118l-.3055564%204.0000105h-4.1944554v11.0000288H9.00001574z%22%20fill%3D%22%23FFFFFF%22%20fill-rule%3D%22nonzero%22%2F%3E%3C%2Fsvg%3E");
}

```

# JS
JS is run through a build process that includes Babel and Browserify.

## Babel
Babel allows developers to write JS using modern language features such as arrow functions and spread operators. It does so, by compiling the source code into backward compatible code that works in older browsers (Internet Explorer). As of this writing, the theme is configured with the ES2015 and React presets.

## Browserify
Browserify is a bundler that allows import and require statements to compile code from different files into a single bundle. This process also uses [factor-bundle](https://github.com/browserify/factor-bundle) to extract any common modules out into a separate file to prevent repeating of common files. These common files are written to a file called `common.js` which is loaded globally.

# Images
The root Images folder is not currently used but is where you would include any background images you would need to reference via CSS.
# Icons
Icons are added throughout the site in different ways, depending on the use case.
## As Content
Content icons are not added or referenced in the cityofraleigh theme, but uploaded by content editors via Drupal's media system. In most cases, these icons are inlined as SVG files in the HTML. This allows their fill color to be overridden via CSS.
## As CSS
CSS icons are added via the `inline-svg()` sass function.
```
background-image: inline-svg('<svg>...</svg>')
```
This function inlines the svg code as a base64 encoded string. This has performance benefits as it eliminates the need to make an additional network request for the icon image.

This approach works well in cases where you have the same icon repeating over and over and you don't need to style the svg contents with CSS.
## As Inline SVG markup
The final way to include SVG icons, is in a Twig template  via the icon component and `{{icon.inline('icon-file-name')}}` macro. Any svg file saved in the `images/icons` directory can be included as markup within a template.

For example, assuming an icon exists at `images/icons/download.svg`, it can be included in a twig template with the following:

```
{% import '@cityofraleigh-components/icons/icon.twig' as icon %}
{{ icon.inline('download') }}
```
# Misc.
## Responsive Tables
[Tablesaw.js](https://github.com/filamentgroup/tablesaw) is implemented globally on the site in `global.js`. All `<table>` elements within `.page-content` will automatically have the tabelsaw [Swipe mode](https://github.com/filamentgroup/tablesaw#swipe-mode) applied. After much testing, swipe was determined to be the best option as it took into account the table container's width and adjusted automatically. Tables are switched to [Stack mode](https://github.com/filamentgroup/tablesaw#stack-mode) on screens smaller than `650px`.

If a different mode or configuration set is needed for specific instances, it is recommended to create a new script that will target an individual table with the required attributes or include those attributes in the table markup itself.

## Raleigh Grid View Display
The _Raleigh Grid_ is a custom Views display plugin provided by the _Raleigh Views_ module. This Views display allows the creation of 3-, 4- and 6-up grid views easy -- without the need to configure any specific classes. The 3 options make use of the `o-layout-grid--3`, `o-layout-grid--4` and `o-layout-grid--6` classes, respectively.

## Alert Banner
### Overview
The alert banner is a sitewide block that appears between the header and page content.  The banner will appear under the following conditions:
- The Alert node is selected in the "Sitewide Alert" form on the Dashboard at /admin/dashboard.
- The Alert node is published (Note: Administrators can see unpublished content so it is important to verify for anonymous users that the Alert is published).
- The current date and time is between the "Alert Date" Start date and End date.

### Code Updates
The alert block is placed using the Block UI in "Structure > Block layout" and managed in configuration.  The block and PHP logic to generate the block are located in `modules/custom/raleigh_alerts`.  The block is built using `/modules/custom/raleigh_alerts/src/Plugin/Block/AlertBlock.php` and depends on `raleigh_alerts_get_alert()` located in `/modules/custom/raleigh_alerts/raleigh_alerts.module`.
The form that appears on the Dashboard page is a block generated by `/modules/custom/raleigh_alerts/src/Plugin/Block/AlertDashboardBlock.php` and depends on `raleigh_alerts_get_current_alert()`.

### Template Updates
The block is included in the header template that exists at `themes/custom/cityofraleigh/components/header/header.twig`.  The default block template is overridden at `themes/custom/cityofraleigh/templates/block/block--raleighsitewidealert.html.twig` in order to add the `site__alert` class.  The alert node uses the "Featured Small" view mode with a template override located at `themes/custom/cityofraleigh/templates/node/node--alert--featured-small.html.twig`.
