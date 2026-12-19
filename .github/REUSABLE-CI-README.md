# SmartHire Reusable Backend CI

## Purpose

The Common repository hosts `.github/workflows/reusable-ci.yml`. Each Node.js backend repository has its own `.github/workflows/ci.yml` that calls it. GitHub checks out the caller's source code and runs validation on a GitHub-hosted runner. No EC2 instance is needed for this CI.

## Prerequisites

- GitHub Actions enabled in the service repository.
- Common workflow committed to the referenced branch or commit. If Common is private, allow access from the calling repositories in Common's Actions settings and check organization Actions policies.
- Node.js 22 by default, npm and a committed, matching `package-lock.json`.
- A valid `package.json` with the scripts below, plus the corresponding installed development dependencies and configuration files.
- Tests runnable in a noninteractive environment. Start any required databases or message brokers in CI and supply test-only configuration securely.
- A valid Dockerfile and build context if `docker-build: true`. Ensure required files are included by .dockerignore rules.

## Required npm scripts

The shared workflow previously proposed expects:

```json
{
  "scripts": {
    "format:check": "prettier --check .",
    "lint": "eslint .",
    "typecheck": "tsc --noEmit",
    "test": "vitest run",
    "build": "tsc -p tsconfig.build.json"
  }
}
```

Merge these into your existing scripts. Adjust build to your actual TypeScript configuration. Install and configure Prettier, ESLint with TypeScript support, TypeScript and Vitest. Commit the lockfile. If test includes Playwright, configure its browsers, server and dependencies as needed or separate unit and integration scripts and update the shared workflow accordingly. Ensure tests actually exist.

## Add CI to Identity-service

Create `.github/workflows/ci.yml` in the Identity-service repository:

```yaml
name: Identity Service CI

on:
  pull_request:
    branches: [main]
  push:
    branches: [main]

permissions:
  contents: read

jobs:
  ci:
    uses: Team-SmartHire-AI/Common/.github/workflows/reusable-ci.yml@main
    with:
      docker-build: true
```

Repeat for Recruitment, Interview, Payment, Notification and other compatible services. Each runs independently. The default working-directory is the repository root. If the app is in a subfolder, pass `working-directory: backend` and place the lockfile and Dockerfile there. Override `node-version` if needed. Pin the reusable workflow to a reviewed full commit SHA for stable releases.

## Shared workflow contract

The proposed reusable workflow accepts `working-directory` (default `.`), `node-version` (default `22`) and `docker-build` (default `false`) through `workflow_call`. It runs `npm ci`, formatting, lint, type checking, tests, application build and optionally Docker build. Its checkout uses the caller's repository. Ensure cache-dependency-path points to the caller's lockfile. Each caller must use the same input names as the shared workflow.

## What happens when something is missing?

| Problem | Expected result | Fix |
| --- | --- | --- |
| Missing or inconsistent lockfile | npm ci fails | Generate and commit an updated lockfile |
| Missing npm script | npm run fails | Add the required script or agree on a workflow change |
| Missing lint/format configuration | Check may fail or use defaults | Add the intended configuration and verify results |
| Type errors | Typecheck fails | Fix TypeScript errors |
| Failing tests | Test step fails | Fix tests or application |
| No tests discovered | Vitest normally exits nonzero | Add tests and check discovery settings |
| Missing Dockerfile when enabled | Docker build fails | Add Dockerfile or disable Docker build until ready |
| Missing runtime configuration | Tests or build may fail | Provide safe test configuration |
| Wrong workflow reference or access | Workflow cannot be resolved | Check path, ref and Actions access |

A failed required step fails the CI job. GitHub branch protection or rulesets must require the CI check to prevent merging failed code. Run a test PR and confirm both passing and failing checks behave as expected.

## Local verification

From the service directory run:

```bash
npm ci
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
docker build -t smarthire-ci .
```

The Docker command applies when Docker validation is enabled. Each successful command should exit with status 0. Read the GitHub Actions job logs for the first failing step.

## Docker and deployment

The CI runner builds the image to verify the Dockerfile. A successful build alone does not verify that the container starts or handles requests. Add a container health check or smoke test if required. Image publishing to ECR and deployment to EC2 belong in a separately configured delivery workflow. Avoid committing credentials or production secrets.

## Common boilerplates

To automatically validate changes to the boilerplates in Common, add a caller workflow with a pull_request/push trigger and a local reference `uses: ./.github/workflows/reusable-ci.yml` with the appropriate working-directory. These callers are optional for service reuse and valuable for validating boilerplate changes. Update their path filters to include both their own workflow and the reusable workflow.
