# railpack-test

A small **pnpm monorepo** that reproduces why deploying a single app from a
monorepo on Railpack fails today — and why a **custom build command**
(ENG-2987 / PR #6583) fixes it.

## The apps

- `apps/api` — the app we actually want to deploy. No required build-time env
  vars. Also serves the build-env-var check on `/` (reads `BUILD_GREETING`).
- `apps/web` — a sibling app that **requires** 3 build-time env vars
  (`DATABASE_URL`, `NEXT_PUBLIC_API_URL`, `SESSION_SECRET`). If any is missing
  its build exits non-zero. These envs have nothing to do with the API.

## The problem (build fails without the change)

Railpack auto-detects the root `build` script, which is `pnpm -r build` — it
builds **every** app in the workspace. So deploying the API still drags `web`
into the build, and `web` dies because its 3 envs aren't set:

```
pnpm build
# apps/web build: [@repo/web] build failed: missing required env var(s): ...
# ELIFECYCLE Command failed with exit code 1
```

There is no way to set those envs for `web` without polluting the API
deployment — and you shouldn't have to. You just want to build the API.

## The fix (custom build command)

Set the build command to target only the app you're deploying:

```
pnpm --filter @repo/api build
# apps/api build: Baked build info: { ... }   exit 0
```

Now only the API builds, `web` is never touched, and the deploy succeeds.

> Note on syntax: use `pnpm --filter @repo/api build` (filter **before** the
> script). `pnpm build --filter @repo/api` does **not** work — pnpm treats
> `--filter @repo/api` as args to the root `build` script rather than a filter,
> so it still runs `pnpm -r build` and `web` fails again.
