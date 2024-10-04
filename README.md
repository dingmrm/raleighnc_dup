# Raleighnc.gov - Drupal 10 Site
* Prod URL: https://raleighnc.gov/
* Shortname: COR
* Overview: This is the main site for the City of Raleigh, NC

---
01. [People & Roles](#people--roles-in-project)
02. [Communication](#communication)
03. [Repository](#repository)
04. [Hosting](#hosting)
05. [Configuration Workflow](#configuration-workflow)
06. [Composer](#composer)
07. [Local Development](#local-development)
08. [Development Workflow](#development-workflow)
09. [Automated Testing](#automated-testing)
10. [Critical CSS](#critical-css)
11. [XDebug](#xdebug)
12. [Theme](#theme)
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

This project uses a GitHub Actions deployment workflow. Code should be committed to the
Github repo -- never commit directly to Pantheon.

The theme assets are ignored from the source repo and are automatically built with the Github action and pushed to Pantheon. Because of this, you will need to build the theme assets locally after pulling. See the README.md file in the theme directories for more information.

![COR Workflow](./COR-Workflow.png)

### Branches
- `main`: The production ready branch. This corresponds to the `master` branch in the Pantheon repository.
- `qa`: The branch for user acceptance testing. This corresponds to the `qa` branch in the Pantheon repository. `qa` is considered a throw-away branch and should be reset to `main` after every deployment to production.
- `release`: The branch used for staging features approved for the next release. This corresponds to the `release` branch in the Pantheon repository. It is intended to be merged into `main` as part of the production release process.
- `feature/[cor-###]`: Feature branches for development – named after the corresponding Jira ticket.  These branches should be forked from the active `release/#.#.#` branch and merged into the current release branch via pull requests once approved.
- `hotfix/[cor-###]`: Branches for hotfixes – changes that must be released outside the normal release schedule. Also named after the corresponding Jira ticket. These branches should be forked from the `main` branch and merged into `main` via pull requests once approved.

### Deployments
Code pushed to `github/main` is automatically pushed to `pantheon/master`. These changes will then need to be manually moved from `dev` to `test` and `live` by Nicole Benes. Whenever code is deployed to a pantheon environment, `drush deploy` is run to automatically import configuration changes, run database updates and clear the cache.

Aten developers should avoid merging code directly into `main` unless explicitly asked to do so.

### Sprint Cycles
Sprints happen at monthly intervals. All code should be reviewed and tested prior to deployment. The sprint cycle is as follows:

#### Sprint Start
1. Ensure `release` is up to date with `main`. This branch is used to stage approved features for the next release.
    ```bash
    terminus backup:create raleighnc.release --element=db
    git checkout main
    git pull
    git checkout release
    git pull
    git rebase main
    git push
    ```
3. Once the `release` branch is updated, the live database should be imported into the `release` environment on Pantheon.
4. Create a new `qa` branch from `main`. This branch will be used for user acceptance testing.
    ```bash
    terminus backup:create raleighnc.qa --element=db
    git checkout qa
    git fetch origin
    git reset --hard origin/main
    git push origin qa --force
    ```
5. Once the `qa` branch is reset, the live database should be imported into the `qa` environment on Pantheon. Note that any demo content from unreleased features will be lost and need to be recreated.

#### Sprint Development
All development should be done in feature branches. These branches should be forked from `release` branch.

```bash
git checkout release
lando drush deploy
git checkout -b feature/cor-###
```

1. If your local database is outdated (more than 24 hours), import a new one from production
Once a feature is ready for testing...
1. [Open a pull request](https://github.com/CORaleigh/raleighnc/compare) against `release`. Name the pull request after the Jira ticket number and title. This name will appear in the auto-generated release notes. Assign this pull request to the tech lead an update the Jira ticket with the link to the pull request. This will trigger a deployment to a new multi-dev on pantheon named `cor-###`.
2. To make QA easier for the Raleigh team, this ticket should also be merged into `qa` for user acceptance testing. This does not require an additional pull request. Developers may merge the feature branch into `qa` directly.
    ```bash
    git checkout qa
    git pull
    git merge feature/cor-###
    git push
    ```
2. Once deployed to the `qa` environment, visit the qa site, test the feature, create any test content needed then update the Jira ticket to indicate that the feature is ready for testing including any appropriate links or screenshots.
3. Assign the Jira ticket to a team member for testing.
4. Once the pull request is approved AND the Jira ticket is marked "Approved to go Live" by the client, the pull request may be merged into the `release` branch then the ticket should be assigned to Nicole Benes for deployment to production.
5. Delete the feature branch after merging.
6. Delete the multi-dev environment after the feature has been merged into release.

#### Sprint End and Release
1. Open a new pull request to merge the `release` branch into `main`.
2. Once merged, [create a tag](https://github.com/CORaleigh/raleighnc/tags) in github for the release. Tags should be numbered with the next available minor number. For example, if the last tag was `1.0.0`, the next tag should be `1.1.0`.
3. Once the tag is created, a `release` can be created in Github which will automatically generate release notes based on the merged pull requests.

### Hotfixes
Hotfixes are emergency changes that need to be deployed to production immediately. These should be done in a feature branch named after the Jira ticket with the `hotfix/` prefix. For example `hotfix/cor-123`. These branches should be created from the `main` branch and merged directly into `main` via pull request after review.

```bash
git checkout main
lando drush deploy
git checkout -b hotfix/cor-###
```

Once a hotfix is ready for testing...
1. [Open a pull request](https://github.com/CORaleigh/raleighnc/compare) against `main`.
1.1. Name the pull request after the Jira ticket number and title.
1.2. Assign this pull request to the tech lead an update the Jira ticket with the link to the pull request. This will trigger a deployment to a new multi-dev on pantheon named `cor-###`.
2. To make QA easier for the Raleigh team, this hotfix should also be merged into `qa` for user acceptance testing. This does not require an additional pull request. Developers may merge the feature branch into `qa` directly.
    ```bash
    git checkout qa
    git pull
    git merge hotfix/cor-###
    git push
    ```
2. Once deployed to the `qa` environment, visit the qa site, test the feature, create any test content needed then update the Jira ticket to indicate that the feature is ready for testing including any appropriate links or screenshots.
3. Assign the Jira ticket to a team member for testing.
4. Once the pull request is approved AND the Jira ticket is marked "Approved to go Live" by the client, the pull request may be merged into the `main` branch by Nicole Benes for deployment to production.
5. Delete the hotfix branch after merging.
6. Once merged, [create a tag](https://github.com/CORaleigh/raleighnc/tags) in github for the release. Hotfix tags should be numbered with the next available patch number. For example, if the last tag was `1.0.0`, the next tag should be `1.0.1`.
7. Once the tag is created, a `release` can be created in Github which will automatically generate release notes based on
8. Delete the multi-dev environment after the feature has been merged into `main`.

### Commit messages

Commit messages should follow the convention:

```
COR-###: A full sentance description of the change.
```

### Node.js Version
Various aspects of this project, including testing tools and custom themes use Node.js to run tests, compile CSS and JS, and more. The version of Node.js used is specified in the `.nvmrc` file in the root of the project. To use the correct version of Node.js, you will need to install [nvm](https://github.com/nvm-sh/nvm) and run `nvm use` in the root of the project and within the `docroot/themes/custom/raleigh` directory. Note: You may need to run `nvm install` the first time you run `nvm use` to install the correct version of Node.js.

## Local Development

This project is configured to run on Lando. See https://docs.devwithlando.io/ for more information.

### Installation
1. Install Lando
2. Clone the repository
3. Run `lando start` from the root of the project

#### Drush
Drush is installed in the Lando container and can be run using the `lando drush` command. For example, to run `drush status` you would run `lando drush status`.

### GrumPHP and Git Workflow


GrumPHP is installed for local development. It should be installed when doing `composer install` for deployments to Pantheon we should do `composer install --no-dev` (configured in github actions workflows). 

GrumPHP is used code-quality testing and analysis using code sniffer and PHPStan. When GrumPHP is installed Git hooks are created to run the code-quality tools and test whether the commit changes pass. You must follow the angry Gnome prompt until he's All good! 

git_commit_message is another code-quality tool GrumPHP provides that will validate the message based on the pattern, the pattern should follow these rules and format.

`COR-1581: remove old php script add one for prepare git message`

1. No empty message
2. Enforce capitalization at subject begining
3. No punctuations in message to help readibility in repo
4. No trailing period, as in no period at the end of message
5. Only single line subject to help de-clutter messages in repo

If you're following the COR Workflow and naming your branches with the `feature/cor-123` and `hotfix/cor-123` convention. You can run this script to create a prepare commit message hook that will automatically add the `COR-123` as the beginning of your commit message. So, you only have to type the message and then the ticket number will be prepend to the message. 

`php utils/prepare_cmt_msg.php`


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
