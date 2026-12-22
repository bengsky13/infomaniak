# Infomaniak Node.js Git-hook test

This is a minimal Node.js hello-world application for testing the build
environment.

## Run locally

```sh
npm install
npm start
```

The server listens on `PORT` (default `3000`). `npm install` also configures the
tracked hooks in `.githooks`.

## Hook test

After the hooks are configured, a checkout runs `.githooks/post-checkout`, which
writes the hook process identity to `/tmp/res.txt`.
