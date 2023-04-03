const path = require('path');

const testDomain = process.env.TEST_DOMAIN || 'https://staging-raleighnc.pantheonsite.io';
const referenceDomain = process.env.REFERENCE_DOMAIN || 'https://raleighnc.gov';

const scenarios = [
  {
    label: "Home",
    url: '/',
    removeSelectors: [
      '.accolade',
      '.site-alert',
    ]
  },
  {
    label: "Alert",
    url: '/COVID-19',
  },
  {
    label: "Alert Update",
    url: '/node/226',
  },
  {
    label: "Core Service",
    url: '/services/parks',
  },
  {
    label: "Directory Entry",
    url: '/services/parks',
  },
  {
    label: "Event",
    url: '/events/independence-day-0',
  },
  {
    label: "Event Series",
    url: '/events/city-holidays-series',
  },
  {
    label: "News",
    url: '/news/2021-01-26-city-continues-temporary-curbside-pickup-zones',
  },
  {
    label: "Org Unit",
    url: '/city-council',
  },
  {
    label: "Place",
    url: '/places/pullen-park',
  },
  {
    label: "Project",
    url: '/projects/civic-campus',
  },
  {
    label: "Service",
    url: '/services/doing-business/utility-billing-faq',
  },
  {
    label: "Status Alert",
    url: '/status-alerts/fitness-rooms-open',
  },
  {
    label: "Support",
    url: '/SupportPages/backflow-tester-and-installer-resources',
  },
  {
    label: "Upcoming Events and Programs at Dorothea Dix Park",
    url: 'news/2019-08-16-upcoming-events-and-programs-dorothea-dix-park',
  },
  {
    label: "Special Projects",
    url: 'SupportPages/special-projects',
  },
  {
    label: "VIRTUAL - Planning Commission Committee of the Whole",
    url: 'events/virtual-planning-commission-committee-whole-0',
  },
  {
    label: "Plan and Prepare",
    url: 'SupportPages/plan-and-prepare',
  },
  {
    label: "Community Gardens",
    url: 'services/zoning-planning-and-development/community-gardens',
  },
  {
    label: "Raleigh Locals Guide",
    url: 'services/communication-and-outreach/raleigh-locals-guide',
  },
  {
    label: "Planning Commission - Virtual",
    url: 'events/planning-commission-virtual-17',
  }
];

const defaultScenario = {
  "delay": 1000,
  "hideSelectors": [
    // Maps sometimes take too long to load, causing false negatives.
    '.esri-view'
  ],
  "removeSelectors": [
    ".site-alert",
    // External link icon is not consistent across environments when links
    // have absolute urls to the raleighnc.gov site.
    "a.ext > svg"
  ],
  "hoverSelector": [],
  "postInteractionWait": 3000,
  "selectors": [
  ],
  "selectorExpansion": true,
  "expect": 0,
  "misMatchThreshold": 3,
  "requireSameDimensions": true
};

const defaultConfig = {
  "id": "raleighnc",
  "viewports": [
    {
      label: "phone",
      "width": 320,
      "height": 480
    },
    {
      label: "tablet",
      "width": 1024,
      "height": 768
    },
    {
      label: "desktop",
      "width": 1440,
      "height": 768
    }
  ],
  "onBeforeScript": "puppet/onBefore.js",
  "onReadyScript": "puppet/onReady.js",
   "paths": {
    "bitmaps_reference": "backstop_data/bitmaps_reference",
    "bitmaps_test": "backstop_data/bitmaps_test",
    "engine_scripts": "backstop_data/engine_scripts",
    "html_report": "backstop_data/html_report",
    "ci_report": "backstop_data/ci_report"
  },
  "report": [
    "browser"
  ],
  "engine": "puppeteer",
  "engineOptions": {
    "args": [
      "--no-sandbox"
    ]
  },
  "asyncCaptureLimit": 2,
  "asyncCompareLimit": 25,
  "debug": true,
  "debugWindow": false
};

const config = {
  ...defaultConfig,
  scenarios: scenarios.map(scenario => ({
    ...defaultScenario,
    ...scenario,
    url: path.join(testDomain, scenario.url),
    referenceUrl: path.join(referenceDomain, scenario.url),
  })),
};

module.exports = config;
