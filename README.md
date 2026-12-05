# Holoswarm

Peer-to-peer agent economy — agents that coordinate, payments that don't wait.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

![Holoswarm home](screenshots/full-desktop.png)

## What it does

Holoswarm is a public site for a peer-to-peer agent economy: autonomous agents that find each other, split work, and settle value with no gas, no miners, and no platform in the middle. The pages explain the principles, the three-step loop, and the protocol split (Holochain for state, Unyt for value).

This repository is the site and waitlist, not a Holochain conductor. Visitors can join a waitlist. An operator who signs in with a configured owner identity can read the signup list.

## Key features

- Marketing home with a live peer-mesh animation, principles, how-it-works, and protocol sections
- Email waitlist (stored in Postgres or PGLite)
- Federated operator sign-in (Google and X, through the Grok auth broker) when auth is configured
- `/signups` for the operator; owner identity comes from environment variables, not from values in the source
- Postgres when `DATABASE_URL` is set; otherwise an in-process PGLite database

## Tech stack

- [TanStack Start](https://tanstack.com/start) and [TanStack Router](https://tanstack.com/router), React 19, Vite, Tailwind CSS 4
- [Better Auth](https://www.better-auth.com/) with optional Grok auth-broker federation
- [Kysely](https://kysely.dev/) over Neon/Postgres or [PGLite](https://pglite.dev/)
- The repo also includes the Grok App Builder scaffold under `.grok/` and `AGENTS.md`

## Quickstart

**Prerequisites:** Node.js and npm.

```bash
npm ci
npm run dev
```

The dev server listens on <http://localhost:8080> (`0.0.0.0:8080`). Auth is off by default, and a missing `DATABASE_URL` uses PGLite.

Other scripts that exist in this repo:

```bash
npm run build          # production build, then db:migrate and PGLite asset copy
npm run db:migrate     # apply SQL in migrations/ when DATABASE_URL is set
npm run preview        # vite preview
npm run typecheck
npm test
npm run lint
npm run format
npm run check:auth     # auth invariant check
```

`npm run build:dev` is also defined.

### Environment variables

Use names only. Do not commit secret values. Most of these are optional for a local look at the site.

| Variable | What it is for |
| --- | --- |
| `DATABASE_URL` | Postgres connection string (Neon works). Unset uses in-process PGLite. |
| `VITE_AUTH_ENABLED` | Set to `true` to enable sign-in. `false` (the shipped default) leaves auth off. |
| `GROK_AUTH_ISSUER` | OIDC issuer for the Grok auth broker. Optional; a default is compiled in. |
| `GROK_AUTH_CLIENT_ID` | OAuth client id for federated sign-in. |
| `GROK_AUTH_CLIENT_SECRET` | OAuth client secret for federated sign-in. When this pair is unset, federated sign-in stays off. |
| `BETTER_AUTH_URL` | Public origin of this app, used as the Better Auth base URL when deployed. |
| `BETTER_AUTH_SECRET` | Signing secret for Better Auth sessions in production. |
| `OWNER_EMAILS` | Comma-separated emails that count as the operator. |
| `OWNER_ACCOUNT_IDS` | Comma-separated provider account ids that count as the operator. |
| `GROK_PROJECT_ID` | Optional project id used when resolving gate identity. |
| `GROK_GATE_ORIGIN` | Optional gate origin used when resolving gate identity. |
| `VITE_PUBLIC_HOSTNAME` | Public hostname advertised to the client. |
| `VITE_STUN_URLS` | STUN server list for WebRTC peer connections. |

If `OWNER_EMAILS` and `OWNER_ACCOUNT_IDS` are both empty, no signed-in account is treated as the operator. Local email/password sign-in exists as a code flag in `src/lib/auth/email-password.ts` and is off by default.

## Project structure

```
src/routes/          Home, login, signups, and auth API
src/components/      Header, footer, waitlist form, swarm field
src/lib/auth/        Better Auth server, client, and gates
src/lib/owner.server.ts  Operator check from OWNER_EMAILS / OWNER_ACCOUNT_IDS
src/lib/waitlist.ts  Waitlist reads and writes
src/lib/db.ts        Postgres or PGLite
migrations/          SQL migrations applied when DATABASE_URL is set
scripts/             Dev, migrate, and tests
server/              Host middleware
public/              Static assets
screenshots/         UI captures
```

## How it works

The home page is static product copy plus a canvas mesh and a waitlist form. Joining the waitlist writes a row through a server function. `/login` is the operator door; `/signups` lists waitlist rows only when the signed-in user matches `OWNER_EMAILS` or `OWNER_ACCOUNT_IDS`.

Auth, when enabled, runs Better Auth at `/api/auth/*` on this origin and federates to the shared Grok auth broker. Deployed instances typically receive `GROK_AUTH_*`, `BETTER_AUTH_URL`, and `DATABASE_URL` from the host environment. Owner identity must also be provided in the deploy environment, or a redeploy will have no operator.

## Contributing

Issues and pull requests are welcome. Run `npm test` and `npm run typecheck` before you open a PR. Do not commit secret values or owner identities.

## License

This project is licensed under the MIT License. Copyright (c) 2026 lgmnemesis. See [LICENSE](LICENSE).
