const fs = require('fs');
const path = require('path');
const critical = require('critical');
// The domain to use as a source.
const domain = process.env['DOMAIN'] || 'http://raleighnc.ddev.site';
// The relative directory in which to save the critical css assets.
const distDirectory = '../../web/themes/custom/cityofraleigh/critical-css';

const pages = [
  {
    src: '/',
    dest: 'front.css',
  },
  {
    src: '/news',
    dest: 'path-news.css',
  },
  {
    src: '/events',
    dest: 'path-events.css',
  },
  {
    src: '/events/calendar?department=All&service=13121&type=All',
    dest: 'path-events-calendar.css',
  },
  {
    src: '/services',
    dest: 'path-services.css',
  },
  {
    src: '/projects',
    dest: 'path-projects.css',
  },
  {
    src: '/departments',
    dest: 'path-departments.css',
  },
  {
    src: '/news/storm-aftermath',
    dest: 'alert.css',
  },
  {
    src: '/node/226',
    dest: 'alert_update.css',
  },
  {
    src: '/services/trash-recycling-and-clean',
    dest: 'service_core.css',
  },
  {
    src: '/news/2021-06-01-city-awards-35m-nonprofits-help-those-experiencing-or-risk-homelessness',
    dest: 'news.css',
  },
  {
    src: '/events/dorothea-dix-park-leadership-committee-virtual-8',
    dest: 'event.css',
  },
  {
    src: '/events/find-it-fridays',
    dest: 'event_series.css',
  },
  // Page.
  // Using this as the default critical CSS for all pages that don't have more specific stylesheets.
  {
    src: '/fires-and-emergencies',
    dest: 'default-critical.css',
  },
  {
    src: '/places/pullen-park',
    dest: 'place.css',
  },
  {
    src: '/services/safety/police-field-operations-division',
    dest: 'service.css',
  },
  {
    src: '/status-alerts/forest-ridge-park-mountain-bike-trail',
    dest: 'status_alert.css',
  },
  {
    src: '/projects/crabtree-creek-west-trail',
    dest: 'project.css',
  },
  {
    src: '/budget-and-management-services',
    dest: 'organizational_unit.css',
  },
  {
    src: '/SupportPages/zoning-cases',
    dest: 'support_pages.css',
  },
];

fs.readdir(distDirectory, (err, files) => {
  'use strict';

  if (err) {
    throw err;
  }

  for (const file of files) {
    fs.unlink(path.join(distDirectory, file), err => {
      if (err) {
        throw err;
      }
    });
  }
});

const generate = (page) => {
  'use strict';
  return critical
    .generate({
      base: '/',
      src: domain + page.src,
      ignore: ['@font-face', 'background-image'],
      target: {
        css: path.join(process.cwd(), distDirectory, page.dest)
      },
      penthouse: {
        renderWaitTime: 2000
      },
      dimensions: [
        {
          height: 700,
          width: 375
        },
        {
          height: 900,
          width: 1400
        }
      ]
    })
    .then(() => console.log(`CSS for ${domain + page.src} saved to ${page.dest}.`))
    .catch(console.log);
};

console.log(`Generating critical CSS stylesheets...`);
console.log(`Domain: ${domain}`);
console.log(`Destination Directory: ${distDirectory}`);

Promise.all(pages.map(generate))
  .then(() => console.log('All done! Critical CSS stylesheets have been generated.'))
  .catch(console.log);
