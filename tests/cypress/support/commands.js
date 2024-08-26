// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add("login", (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add("drag", { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add("dismiss", { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite("visit", (originalFn, url, options) => { ... })
// import 'cypress-drupal';

//     cy.location().should((location) => {
//       expect(location.pathname).to.eq(`/user/${Cypress.env('uid')}`);
//     });

Cypress.Commands.add('drupalLogin', (user, password) => {
  Cypress.log({
    message: `as ${user}`,
  });

  return cy.request({
    method: 'POST',
    url: '/user/login',
    form: true,
    log: true,
    body: {
      name: user,
      pass: password,
      form_id: 'user_login_form',
    },
  });
});

Cypress.Commands.add('drupalLogout', () => {
  Cypress.log({});

  return cy.request({
    url: '/user/logout',
    log: true,
  });
});

Cypress.Commands.add('loginAs', (user) => {
  cy.drupalLogout();
  cy.drupalLogin(
    user.username,
    user.password
  );
  cy.visit('/user');
  cy.location().should((location) => {
    expect(location.pathname).to.eq(`/user/${user.uid}`);
  });
  return cy.wrap(user);
});

function stringifyArguments (args) {
  return args.join(' ');
}

function stringifyOptions (options) {
  return Object.keys(options).map(option => {
    let output = `--${option}`;

    if (options[option] === true) {
      return output;
    }

    if (options[option] === false) {
      return '';
    }

    if (typeof options[option] === 'string') {
      output += `="${options[option]}"`;
    } else {
      output+= `=${options[option]}`
    }

    return output;
  }).join(' ')
}

Cypress.Commands.add('drush', (command, args = [], options = {}) => {
  const drushCommand = `${command} ${stringifyArguments(args)} ${stringifyOptions(options)} -y`;
  const processResult = (result) => {
    const output = result.stdout.trim() + '/n' + result.stderr.trim();

    const warning = output.match(/\[warning\] (.+)/);
    const success = output.match(/\[success\] (.+)/);
    const notice = output.match(/\[notice\] (.+)/);

    return {
      stdout: result.stdout.trim(),
      stderr: result.stderr.trim(),
      output,
      warning: warning ? warning[1] : null,
      success: success ? success[1] : null,
      notice: notice ? notice[1] : null,
    };
  }

  return cy.exec(`${Cypress.config('drushCommand')} ${drushCommand}`, {
    failOnNonZeroExit: false,
  })
    .then(processResult);
});

Cypress.Commands.add("terminusDrush", (cmd) => {
  // Terminus Drush Fails...this is a workaround.

  const site = Cypress.env("pantheonSite");
  const env = Cypress.env("pantheonEnv");
  const terminus = Cypress.env("terminus");
  return cy.exec(`${terminus} connection:info ${site}.${env} --format=json`)
    .its("stdout")
    .should("contain", "sftp_command")
    .then(function (stdout) {
      const connections = JSON.parse(stdout);
      const sftp_connection = connections.sftp_command;
      const env_connection = sftp_connection.replace("sftp -o Port=2222 ", "");
      const execCmd = `ssh -T ${env_connection} -p 2222 -o "StrictHostKeyChecking=no" -o "AddressFamily inet" "drush ${cmd}"`;
      return cy.exec(execCmd);
    });
});

Cypress.Commands.add('createUserWithRole', (username, password, roles = []) => {
  Cypress.log({
    message: `Create: ${username}`,
  });
  return cy.drush('user:create', [username], { password })
    .its('success')
    .should('match', /Created a new user/gm)
    .then(function (success) {
      const uid = success.match(/Created a new user with uid ([0-9]+)/)[1]
      cy.log(uid);
      roles.forEach(role => {
        cy.drush('user:role:add', [role, username])
          .its('success')
          .should('match', /Added/gm);
          Cypress.log({
            message: `assign ${role} role`,
          });
      });
      cy.wrap({
        username,
        password,
        uid,
      })
    })
});

Cypress.Commands.add('deleteUser', (username) => {
  cy.drush('sqlq', ['"TRUNCATE TABLE content_lock"'])
    .its('output')
    .should('match', / /gm);
  Cypress.log({
    message: `Delete: ${username}`,
  });
  cy.drush('user:cancel', [username], { 'delete-content': true})
    .its('output')
    .should('match', new RegExp(`(\\[notice\\] Message: Account \\/${username}\\/ has been deleted|\\[warning\\] Unable to load user)`, 'gm'))
});

Cypress.Commands.add(
  'typeCkeditor',
  {
    prevSubject: true,
  },
  (prevSubject, html) => {
  cy.get(prevSubject).invoke('attr', 'id').as('ckeditorInstance');

  cy.get('@ckeditorInstance').then((id) => {
    const instance = cy.state('window').CKEDITOR.instances[id];
    if (instance.status !== "ready") {
      instance.on("instanceReady", event => {
        event.editor.setData(html);
      });
    } else {
      instance.setData(html);
    }

    cy.get(`#${id} + .cke iframe`).its('0.contentDocument').then((contentDoc) => {
      cy.get(contentDoc).find('body').contains(html);
    });
  });
});

/**
 * Populates the Primary Image field on a page.
 * @param {Object} options
 * @param {String} options.search
 *  The search term to use in the media library filter to find an image.
 * @param {String} options.src
 *  The src attribute of the desired image. Used to verify the image is present.
 */
Cypress.Commands.add('corPopulatePrimaryImage', (options) => {
  const image = {
    search: 'raleigh-tamale-festival-dix-park',
    src: 'raleigh-tamale-festival-dix-park',
    ...options
  };

  cy.get('input[data-drupal-selector="edit-field-image-primary-0-inline-entity-form-field-stories-image-open-button"]')
    .click();
  cy.get('.media-library-view .views-exposed-form input[data-drupal-selector="edit-name"]')
    .type(`${image.search}{enter}`);
  cy.get(`img[src*="${image.src}"]`)
    .should('be.visible');
  cy.get('.media-library-view input[data-drupal-selector="edit-media-library-select-form-0"]')
    .check();
  cy.get('button.media-library-select')
    .click();
  cy.get('a.media-library-edit__link')
    .should('be.visible');
});

/**
 * Ensures supplied value is an array.
 *
 * @param {*} value
 * @param {*} defaultValue
 * @returns [*]
 *
 */
function forceArrayValue (value, defaultValue) {
  let inputs;

  switch (typeof value) {
    case 'string':
      inputs = [value];
      break;
    case 'array':
      inputs = value.length ? value : [defaultValue];
      break;
    default:
      inputs = [defaultValue];
  }
  return inputs;
}

Cypress.Commands.add('corPopulateTitle', (value) => {
  cy.get('#edit-title-0-value')
    .clear()
    .type(value);
});

Cypress.Commands.add('corPopulateRevisionLog', (value) => {
  cy.get('#edit-revision-log-0-value')
    .clear()
    .type(value);
});

Cypress.Commands.add('corPopulateDepartment', (value) => {
  const defaultValue = 'Parks, Recreation and Cultural Resources (33921)';
  const inputs = forceArrayValue(value, defaultValue);

  inputs.forEach((input, index) => {
    cy.get(`input[data-drupal-selector="edit-field-department-${index}-target-id"]`)
      .type(input);

    if (inputs.length > 1) {
      cy.get(`input[name="field_department_add_more"]`)
        .click();
    }
  });
});

Cypress.Commands.add('corPopulateServiceUnit', (value) => {
  const defaultValue = 'Parks, "Recreation and Cultural Resources-Parks (33271)"';
  const inputs = forceArrayValue(value, defaultValue);

  inputs.forEach((input, index) => {
    cy.get(`input[data-drupal-selector="edit-field-division-or-service-unit-${index}-target-id"]`)
      .type(input);

    if (inputs.length > 1) {
      cy.get(`input[name="field_division-or-service-unit_add_more"]`)
        .click();
    }
  });
});

Cypress.Commands.add('corPopulateCoreService', (value) => {
  const defaultValue = 'Parks (41)';
  const inputs = forceArrayValue(value, defaultValue);

  inputs.forEach((input, index) => {
    cy.get(`input[data-drupal-selector="edit-field-core-service-${index}-target-id"]`)
      .type(input);

    if (inputs.length > 1) {
      cy.get(`input[name="field_core_service_add_more"]`)
        .click();
    }
  });
});
