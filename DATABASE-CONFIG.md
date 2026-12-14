# Database configuration migration

This maintenance branch reads the MongoDB connection URI from the `MONGODB_URI` process environment variable. Configure it in your hosting environment before deploying. A `.env` file is not loaded automatically by this change.

Use a restricted database account and rotate the credentials previously committed to this repository. Revoke the old credentials after updating consumers. Do not copy active credentials into source files, issue comments, logs or backup repositories.

The application stops when the connection URI is missing or blank. Connection failures print a generic message so provider error details do not enter application logs.

Run the isolated database configuration regression tests with:

```sh
node --test test/db.test.cjs
```

These tests mock Mongoose. Full dependency installation, application startup and database integration must still be verified in a non-production environment before merging or deploying. This branch does not purge historical credentials; history cleanup remains pending.
