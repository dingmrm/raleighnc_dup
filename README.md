# Raleighnc.gov Drupal 8 Site
* Prod URL: https://raleighnc.gov/
* Shortname: COR
* Overview: This is the main site for the City of Raleigh, NC

## People & Roles in Project
* Aten
    * Aundrea Billings (PM)
    * John Ferris (Senior Dev, Tech Lead)
    * Ken Woodworth (Designer)
    * Greg Carlson (Back-end Dev)
* City of Raleigh
    * Nicole Benes (Dev)
    * Pete Weber (Web Administrator)
    * Jorge Gao (Creative Director)
    * James Alberque (IT Manager)
    * Beth Berg  (Communications Manager)
## Communication
* Slack: #client-raleigh-devs
* Jira: https://atendesign.atlassian.net/secure/RapidBoard.jspa?rapidView=278
* Microsoft Teams: [link to teams](https://teams.microsoft.com/l/team/19%3a7feff2db7d514371aa9227384b110e76%40thread.skype/conversations?groupId=62078a85-2187-4356-ad73-de1d4ee9d478&tenantId=f03ae146-d945-4924-95c0-7b661c30ddbb)

## Repo(s)
* Host: Pantheon
* Site Name: raleighnc
* Repo Path: [Link](ssh://codeserver.dev.c8cdf148-f64d-4e52-9428-7654aa433ead@codeserver.dev.c8cdf148-f64d-4e52-9428-7654aa433ead.drush.in:2222/~/repository.git)
* Owner: City of Raleigh

## Hosting
### Production
* Provider: Pantheon
* Owner: City of Raleigh
* Access: Aten developers should have access via the Aten Design Group organization, otherwise Nicole Benes can provide access.

## Development Workflow
1. Hotfix/Non-Release Deployments
    1. Make sure your local environment does not have uncommitted changes
    2. If your local database is outdated (more than 24 hours), import a new one from production
    3. On the master branch `git checkout master`
    4. VERY Important: Import configuration changes `drush cim -y` Failing to do so will result in overriding configuration
    5. Create a feature branch based on the Jira ticket name `git checkout -b cor-###`
    6. Make necessary code changes. If changing configuration remember to export configuration `drush cex -y`
        1. Review changes you've made with `git diff`
    1. Commit changes to your feature branch `git add .` and `git commit -m "cor-###: note about the change" and `git push`
    2. Merge into staging branch for testing on Pantheon `git checkout staging` and `git merge cor-###`
    3. After reviewing changes on staging reassign the ticket to a team member for testing.
    4. Once approved, assign the ticket to Nicole Benes for deployment to production.

### Node.js Verison
Various aspects of this project, including testing tools and custom themes use Node.js to run tests, compile CSS and JS, and more. The version of Node.js used is specified in the `.nvmrc` file in the root of the project. To use the correct version of Node.js, you will need to install [nvm](https://github.com/nvm-sh/nvm) and run `nvm use` in the root of the project and within the `docroot/themes/custom/raleigh` directory. Note: You may need to run `nvm install` the first time you run `nvm use` to install the correct version of Node.js.

## Deployments / Configuration Management

It is HIGHLY recommended that database updates and configuration imports happen automatically so it is never forgotten.

1. Review configuration on production and make sure it is not out of sync `/admin/config/development/configuration`
2. If it is you have a couple options
    1. Export the single config(s) out of sync and make sure they are committed along with code being pushed
    2. Grab a fresh database from production, import it into your local development environment then run a configuration export locally and commit the configuration changes to the master branch

Note: In an ideal world, configuration would not be changed on production directly.

## Local Development

See Development Workflow
This project is configured to run on Lando. See https://docs.devwithlando.io/ for more information.

### Installation
1. Install Lando
2. Clone the repository
3. Run `lando start` from the root of the project

## Updating Drupal Core and Contrib modules with Composer
Following the development workflow, updates should be done exclusively with Composer (see https://www.drupal.org/docs/develop/using-composer/using-composer-to-install-drupal-and-manage-dependencies)

1. Updating Drupal core - See https://www.drupal.org/docs/8/update/update-core-via-composer
    1. `composer update drupal/core-recommended --with-dependencies`
    2. `drush updatedb`
    3. `drush cache:rebuild`
2. Updating Drupal modules
    1. `composer update drupal/modulename --with-dependencies`
    2. `drush updatedb`
    3. `drush cache:rebuild`
3. Removing Drupal modules
    1. Note: Be careful doing this. A module MUST be uninstalled on production before you choose to remove from the code base via Composer (this would mean two deploys)
    2. Uninstall the module, export configuration, push code, and deploy to production
    3. After the module is uninstalled on production, you can remove it from the code base using Composer by `composer remove drupal/modulename`
4. Patches
    1. Patches should be done exclusively with Composer as well. It allows all developers to be aware of what modules are getting patched and if any of them fail to apply after an update

## Automated Testing
This project uses Cypress.io for end-to-end tests. See https://docs.cypress.io/guides/overview/why-cypress.html for more information.

### Installation
From the root of the project, run

```
npm install
```

You _must_ configure the environment variables to match the environment in which you are running tests. Copy `cypress.env.example.json` to `cypress.env.json` update the baseUrl, drushCommand and user password values based on your environment.

1. **baseUrl** - Default `https://staging-raleighnc.pantheonsite.io`
    The `baseUrl` is the domain for the site you want to run tests on.
1. **drushCommand** - Default `drush` | `lando drush` | `terminus PANTHEON_SITE.PANTHEON_ENV drush`
    There are some custom cypress commands that utilize drush. Such as creating and cancelling users. The `drushCommand` is the path to the executable for running Drush in your environment. The `setupNodeEvents` option in `cypress.config.js` will automatically set this value depending on the baseUrl. If testing on a Pantheon environment, you must have (termnius)[https://pantheon.io/docs/terminus/] installed and configured.
1. **user[role].password** - No default is set for security purposes. These are the plain text passwords used to login specific test users. You can include any users in this list, but some tests assume there are users for each of the defined roles and will fail if they are not configured.

All these environment variables can also be set on the command line. See Cypress' [Environment Variables](https://docs.cypress.io/guides/guides/environment-variables) documentation for more information.


Note: If your environment is not fully configured to allow SSO, you'll want to disable the  `simplesamlphp_auth`. If installed but not configured correctly, Simple SAML will prevent users from logging out – causing related auth tests to fail.

```
drush pmu simplesamlphp_auth
```

To run the full test suite.

```
npm test
```
By default, this will run the test on https://raleighnc.lndo.site, which is the default localhost if you are using Landos as you local development environment. You can specify a domain to run these tests on using the `CYPRESS_BASE_URL` environment variable.

```
CYPRESS_BASE_URL=https://raleighnc.lndo.site/ npm test
```

*WARNING: Do not run these tests in the production environment at https://raleighnc.gov as they can create test content and make changes not meant for production*

To run Cypress in development mode to write and debug tests
```
npm run cypress:open
```

The same CYPRESS_BASE_URL environment variable can be used here as well.

```
CYPRESS_BASE_URL=https://raleighnc.lndo.site/ npm cypress:open
```

Add documentation regarding databases & local dev tools

## Critical CSS

Refer to the [Critical CSS Readme](/scripts/critical_css/README.md) for documentation on generating Critical CSS stylesheets.
