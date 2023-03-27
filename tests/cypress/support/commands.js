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
    if (result.code !== 0) {
      throw new Error(result.stderr);
    }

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

  return cy.exec(`${Cypress.config('drushCommand')} ${drushCommand}`)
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
