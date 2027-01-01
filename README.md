# MERN authentication app

Sign-up and sign-in with a profile dashboard, built on the MERN stack.

## Features

- Sign-up with profile photo upload
- Sign-in
- Dashboard for the signed-in user
- API and database tests run in GitHub Actions

## Built with

React, Node.js, Express, MongoDB, Mongoose, Multer

## Run locally

```sh
npm ci
npm install --prefix client
MONGODB_URI=mongodb://127.0.0.1:27017/auth npm run dev
```

The API runs on port 5000. Run the tests with `npm test`.

## Notes

- The client uses an older Create React App. On Node 17 or later, set `NODE_OPTIONS=--openssl-legacy-provider` if the build reports an OpenSSL error.
