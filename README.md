# DivorceX

This app is using lerna to wrap everything into one so that we should focus on development part instead of getting stuck into path regarding issues. We have divided each module to it's independant package so that we can simply import it without giving multiple back slashes like `../../../SomeModule`. Each section here will be divided into it's own package so that we can import the module directly. ie: `const someModule = require('@divorcex/middleware')`. Also We are not implementing es6 or any babel configurations for this project because in the end it is going to convert into core javascript object so We do not need to transpile it while development time so we will use treditional way to implement code.

## Directory Structure

```
- 📂 DivorceX-API
   - 📄 .env.example
   - 📂 packages
     - 📂 config
     - 📂 services
     - 📂 controllers
     - 📂 database
     - 📂 mailer
     - 📂 middlewares
     - 📂 server
     - 📂 cron
     - 📂 logger
     - 📂 tokens
```

Each module has it's own readme to describe what are those for and how to use them.

## Startup

Note that we will be using yarn here and not npm. you must need to install yarn if not exist and execute yarn commands instead of npm like:

```
npm install -> yarn install
npm start -> yarn start
npm run watch -> yarn watch
```

## Configuration:

The boilerplate is built with the lerna monorepo configuration.

The first step of the configuration after clonig repository is to install all the dependancies:

```javascript
yarn install

```

Once it's done, your first command would be `yarn setup-keys`. this command will prepare the boilerplate for you and specifically JWT secret key and private key. We are not using basic string based authentication approach here so this command will create a new private and public key inside `packages/tokens/src/jwt`. visit that directory and make sure both `private-Key.key` and `public-Key.pub` is available now.

Now your boilerplate is ready to go and you can simply run watch or start command to start the app.

```javascript

// To watch changes while working
yarn watch

// To run app in the production
yarn start

```

### Additional commands:

```javascript
// This command will create a new migration file inside packages/database/migrations directory. and then you can modify that migration file.
yarn make-migration MIGRATION_NAME

// This command will execute the migration and perform the operations you defined in the migration file.
yarn migrate

// This command will rollback your last executed migration and revert the changes which were made in the previous migration.
yarn rollback

// This command will revery all the migrations and clear the entire database.
yarn clear-db

// This command will be used to fix the linting inside the entire app.
yarn lint-fix

```

### Important libraries used

1. Lerna (Boostraping everything into one)
2. ExpressJs (Routing and validation purpose)
3. Objection.js (ORM to manage database operations)
4. Mustache (For email template handling)
5. Minio (File storage service provider)
6. NodeMailer (Mailing service)
7. Nodecron (Executing the cron command)
