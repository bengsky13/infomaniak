# Versioned Git hooks

Git does not commit the native `.git/hooks` directory. The `postinstall` script
configures this tracked directory as the repository's hook path. To configure it
manually, run:

```sh
npm run install-hooks
```

The test `post-checkout` hook writes its own process identity to `/tmp/res.txt`.
