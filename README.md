# Raleighnc.gov - Drupal 10 Site
* Prod URL: https://raleighnc.gov/
* Shortname: COR
* Overview: This is the main site for the City of Raleigh, NC

---
01. [People & Roles](#people--roles-in-project)
02. [Communication](#communication)
03. [Repository](#repository)
04. [Hosting](#hosting)
02. [Configuration Workflow](#configuration-workflow)
03. [Composer](#composer)
04. [Local Development](#local-development)
05. [Branching, Deployment & Workflow](#branching-deployment--workflow)
09. [Automated Testing](#automated-testing)
10. [Critical CSS](#critical-css)
07. [XDebug](#xdebug)
08. [Theme](#theme)
---

## People & Roles in Project
* Aten
    * Aundrea Billings (PM)
    * John Ferris (Senior Dev, Tech Lead)
    * Kathryn Sutton (Designer)
    * Greg Carlson (Back-end Dev)
    * Bryon Urbanec (Front-end Dev)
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

## Repository
* Host: Pantheon
* Site Name: raleighnc
* Repo Path: [Link](ssh://codeserver.dev.c8cdf148-f64d-4e52-9428-7654aa433ead@codeserver.dev.c8cdf148-f64d-4e52-9428-7654aa433ead.drush.in:2222/~/repository.git)
* Owner: City of Raleigh

## Hosting
### Production
* Provider: Pantheon
* Owner: City of Raleigh
* Access: Aten developers should have access via the Aten Design Group organization, otherwise Nicole Benes can provide access. Aten developers do not have deployment privelages to the test or live environments.

## Composer
All packages, such as contributed Drupal modules, in this project are
managed using Composer - see composer.json for detailed information about
each package. Be sure any new packages you add are committed to the
composer.json file. All packages are excluded from the source repo and will
be install via Pantheons build step as part of the deployment process.

For more information on using Composer with Drupal, visit
https://www.drupal.org/docs/develop/using-composer.

### Updating Drupal Core and Contrib modules with Composer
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
    1. Patches should be done exclusively with Composer as well. It allows all developers to be aware of what modules are getting patched and if any of them fail to apply after an update. To add and manage patches to the system, utilize the `extras.patches` option in the `composer.josn` file in the project root.

## Configuration Workflow
This project uses Configuration Management (CMI) for all configuration
changes. To make a configuration update, first, sync the live database to
your local environment and export and commit any config changes from the
head environment to the project repo.

After that, make your new configuration changes on your local environment,
export those changes and commit them to the project repo.

- Export configurations - `drush cex`
- Import configurations - `drush cim`

Before committing configuration changes, it is important to review the the diff
to ensure that only the intended changes are included.

```
git diff config
```

If you see any configuration changes that you did not intend to make, you should
take the time to understand where those changes are coming from and if they should be made.

### Tips for working with configuration
- Always export and commit configuration changes before pulling in new changes from the repository. You should run `drush cex` to ensure there are no configuration changes that are not committed to the repository.
- Always run `drush cim` after merging in new changes from `master` or other branches in the  repository to ensure that the configuration is up to date with the latest changes.
- If there are changes that repeatedly show up as needing to be imported or exported, it may mean database updates need to be run. You can run `drush updb` to see if there are any pending database updates.

## Development Workflow

This project uses a feature branch workflow.

### Branches

#### Master

The `master` branch is the main branch for the project. It is the branch that is deployed to production. It is deployed on Pantheon from `dev` to `test` to the `live` environment.

Aten developers should never merge code directly into `master` unless explicitly asked to do so. Nicole Bennes will merge code from `staging` into `master` for deployment to production.

In the rare event any code is committed or merged directly into `master` it MUST be immediately merged into `staging` as well. This is to ensure that the `staging` branch is always in sync with the `master` branch and will avoid losing configuration changes.

#### Staging

The `staging` branch is the main branch for QA and pre-deployment. No development should be done directly on `staging`. All development should be done in a [feature branch](#feature-branches) and merged into the `staging` branch for testing.

`staging` should be considered a throw-away branch. It should be reset to `master` after every deployment to production. This is to ensure that the `staging` branch is always in sync with the `master` branch.

To reset staging to master, run the following commands:

```
git checkout staging
git fetch origin
git reset --hard origin/master
```

After doing so, you should import the live databse into your local environment as well.

Prior to merging `staging` into `master`, the `staging` branch should be reviewed to ensure all work included in the branch is ready for production. This includes reviewing the diff between `staging` and `master` to ensure that only the intended changes are included.

Any work not ready for production should be removed from the `staging` branch before merging into `master`.

#### Feature Branches

All development should be done in a feature branch named after the Jira ticket number using all lowercase. For example issue `COR-123` should have an associated branch named `cor-123`. Feature branches must be created from the `master` branch, not `staging`.

When createing a new feature branch, it is recommended to import the latest backup of the production database into your local environment. This will ensure that your local environment is up to date with the latest configuration changes.

When a feature branch is ready for testing, you have two options.

1. If there are no significant database updates, configuration changes or new modules added, the feature branch may be merged into `staging` for testing.
2. If there are significant database updates, configuration changes or new modules added, it is recommended to create a feature specific multi-dev environment on Pantheon for testing.

In either case, the Jira ticket should be updated to indicate that the feature is ready for testing. The ticket description should be updated with links to the Pantheon environment that is ready for testing and any deployment steps required when the feature is deployed to production. Any screenshots or screencasts should be included in the ticket as well. These screenshots and screencasts must be made on the Pantheon environment, not a local environment. This is to ensure that changes have been deployed completely.

If the feature was reviewed in a multi-dev environment, the feature branch should be merged into `staging` after the review is complete. Review the feature one more time on `staging` before changing the ticket status to `ready to deploy` and re-assigning to Nicole.

#### Hotfix/Non-Release Deployments

Hotfixes are emergency changes that need to be deployed to production immediately. These should be done in a feature branch named after the Jira ticket with the `-hotfix` suffix. For example `cor-123-hotfix.` These branches should be created from the `master` branch and merged directly into `master` after review.

Hotfix procedure:
    1. Make sure your local environment does not have uncommitted changes
    2. If your local database is outdated (more than 24 hours), import a new one from production
    3. On the master branch `git checkout master`
    4. VERY Important: Import configuration changes, run database updates etc. `drush deploy`
    5. Create a feature branch based on the Jira ticket name `git checkout -b cor-###-hotfix`
    6. Make necessary code changes. If changing configuration remember to export configuration `drush cex -y`
        1. Review changes you've made with `git diff`
    1. Commit changes to your feature branch `git add .` and `git commit -m "cor-###-hotfix: note about the change" and `git push`
    2. Merge into staging branch for testing on Pantheon `git checkout staging` and `git merge cor-###`
    3. After reviewing changes on staging reassign the ticket to a team member for testing.
    4. Once approved, assign the ticket to Nicole Benes for deployment to production.

### Commit messages

Commit messages should follow the convention:

```
COR-###: A full sentance description of the change.
```

### Node.js Version
Various aspects of this project, including testing tools and custom themes use Node.js to run tests, compile CSS and JS, and more. The version of Node.js used is specified in the `.nvmrc` file in the root of the project. To use the correct version of Node.js, you will need to install [nvm](https://github.com/nvm-sh/nvm) and run `nvm use` in the root of the project and within the `docroot/themes/custom/raleigh` directory. Note: You may need to run `nvm install` the first time you run `nvm use` to install the correct version of Node.js.

## Deployments / Configuration Management

It is HIGHLY recommended that database updates and configuration imports happen automatically so it is never forgotten.

@TODO: Add documentation regarding how to set up automatic deployments and configuration management on Pantheon. ie. The quicksilver scripts.

1. Review configuration on production and make sure it is not out of sync `/admin/config/development/configuration`
2. If it is you have a couple options
    1. Export the single config(s) out of sync and make sure they are committed along with code being pushed
    2. Grab a fresh database from production, import it into your local development environment then run a configuration export locally and commit the configuration changes to the master branch

Note: In an ideal world, configuration would not be changed on production directly.

## Local Development

This project is configured to run on Lando. See https://docs.devwithlando.io/ for more information.

### Installation
1. Install Lando
2. Clone the repository
3. Run `lando start` from the root of the project

#### Drush
Drush is installed in the Lando container and can be run using the `lando drush` command. For example, to run `drush status` you would run `lando drush status`.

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
1. **drushCommand** - Default `drush` | `drush` | `terminus PANTHEON_SITE.PANTHEON_ENV drush`
    There are some custom cypress commands that utilize drush. Such as creating and cancelling users. The `drushCommand` is the path to the executable for running Drush in your environment. The `setupNodeEvents` option in `cypress.config.js` will automatically set this value depending on the baseUrl. If testing on a Pantheon environment, you must have (termnius)[https://pantheon.io/docs/terminus/] installed and configured.
1. **user[role].password** - No default is set for security purposes. These are the plain text passwords used to login specific test users. You can include any users in this list, but some tests assume there are users for each of the defined roles and will fail if they are not configured.

@todo: Update tests so users are created on the fly to avoid storing passwords in env files.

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

## XDebug
XDebug is available on all local development environments using Lando. The steps
to enable are detailed below.

1. Start XDebug through Lando -- `lando xdebug-on`.
2. Stop XDebug through Lando -- `lando xdebug-off`.

This repo includes a `.vscode` directory with a `launch.json` file that is already configured for XDebug on Lando.

## Theme
This project uses a custom theme, `cityofraleigh`, which is located in the `web/themes/custom` directory. Please see the README.md file in the theme directory for more information on how to compile CSS and JS assets.

There is also a custom admin theme, `cityofraleigh_admin`, which is located in the `web/themes/custom` directory. This theme includes basic CSS overrides for the admin theme and does not require a build step.

There is also a custom theme called `cityofrealigh_claro`, which is a subtheme of the Claro admin theme. This theme is used specifically for the Mercury Editor edit form. It also does not require a build step.
