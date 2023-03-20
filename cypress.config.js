const { defineConfig } = require('cypress')
const { execSync } = require('child_process');

module.exports = defineConfig({
  e2e: {
    "baseUrl": "https://raleighnc.lndo.site",
    "fixturesFolder": "tests/cypress/fixtures",
    "specPattern": "tests/cypress/e2e/**/*.cy.{js,jsx,ts,tsx}",
    setupNodeEvents(on, config) {
      let drushCommand = process.env.CYPRESS_DRUSH_COMMAND || config.env.drushCommand || 'drush ';

      // Cypress has trouble reading the output of drush commands run via terminus.
      // This is a workaround that uses sftp to run drush commands on the Pantheon.
      if ((config.baseUrl.endsWith("pantheonsite.io") || config.baseUrl.endsWith("pantheonsite.io/"))
        && config.env.pantheonSite && config.env.pantheonEnv) {
        try {
          const terminus = config.env.terminus || 'terminus';
          const stdout = execSync(`${terminus} connection:info ${config.env.pantheonSite}.${config.env.pantheonEnv} --format=json`);
          const connections = JSON.parse(stdout.toString());

          if (connections.sftp_command) {
            const sftp_connection = connections.sftp_command;
            const env_connection = sftp_connection.replace("sftp -o Port=2222 ", "");
            drushCommand = `ssh -T ${env_connection} -p 2222 -o "StrictHostKeyChecking=no" -o "AddressFamily inet" "drush "`;
          }
        } catch (err) {
          console.error('Unable to get Pantheon connection info for drush commands. Falling back to local drush.');
          console.error(err);
        }
      } else if (config.baseUrl.endsWith("lndo.site") || config.baseUrl.endsWith("lndo.site/")) {
        drushCommand = "lando drush";
      }

      config.drushCommand = drushCommand;
      
      return config;
    },
    "screenshotsFolder": "tests/cypress/screenshots",
    "scrollBehavior": "center",
    "supportFile": "tests/cypress/support/index.js",
    "videosFolder": "tests/cypress/videos",
    "viewportWidth": 1440,
    "viewportHeight": 900
  },
})
