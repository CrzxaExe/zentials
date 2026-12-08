# Security Policy

## Supported versions

Security fixes are applied to the latest released version of `zentials` on npm. If you are using an older version, upgrade to the newest release first.

## Reporting a vulnerability

Please do **not** open public GitHub issues for suspected security vulnerabilities.

Report vulnerabilities privately by contacting the maintainer:

- Email: `zxracreate@gmail.com` (from npm author contact) or open a private security advisory if enabled on GitHub.

When reporting, include:

- Affected version(s) and how you installed the package.
- A minimal reproduction or proof of concept if available.
- Expected impact (for example: prototype pollution, data exposure, command execution, supply-chain risk).

You will receive an acknowledgment as soon as practical. Please allow reasonable time for investigation and a fix before public disclosure.

## Scope notes

`zentials` is a client-side/Node utility library that operates on input data you pass into it. There is no network access, file system access, or shell execution in the published runtime code. Risks are typically limited to unexpected inputs or misuse in your application.
