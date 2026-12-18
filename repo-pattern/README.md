# SmartHire – Node.js Repository Pattern Microservice Template

A production-ready, database-independent Node.js + Express 5 + TypeScript (ES Modules) microservice starter template following a clean layered architecture with the **Repository Pattern** and manual constructor-based dependency injection.

---

## Project Overview

SmartHire consists of seven independent backend microservices and a separate frontend. Services using a layered architecture share this base template so teams can initialize new services quickly with consistent conventions for routing, validation, structured logging, centralized error handling, automated testing, Docker packaging, and CI.

### Purpose of This Template

- Provide a standardized, lightweight starting point for SmartHire microservices.
- Enforce clear separation of concerns across HTTP, business logic, and data-access layers.
- Keep business logic decoupled from specific databases or ORMs.
- Ship pre-configured TypeScript strict mode, ESLint, Prettier, Vitest, Playwright, Pino, Helmet, CORS, and GitHub Actions CI.

---

## Technology Stack

| Category             | Technology                          |
| -------------------- | ----------------------------------- |
| Runtime              | Node.js (LTS v22+) with ES Modules  |
| Web Framework        | Express.js v5                       |
| Language             | TypeScript (strict mode)            |
| Package Manager      | npm                                 |
| Environment Config   | dotenv + Zod                        |
| Validation           | Zod                                 |
| Logging              | Pino (`pino-pretty` in development) |
| Security             | Helmet + CORS                       |
| Dev Runner           | tsx                                 |
| Linting & Formatting | ESLint (flat config) + Prettier     |
| Testing              | Vitest + Playwright                 |

---

## Prerequisites

- **Node.js**: v22 LTS or higher (`node -v`)
- **npm**: v10 or higher (`npm -v`)
- **Git**: Any recent version
- **Docker** _(optional, for containerized builds)_: Docker Desktop or Docker Engine

---

## Folder Structure

```text
Common/
├── .github/
│   └── workflows/
│       └── ci.yml                              # GitHub Actions CI pipeline (scoped to repo-pattern/)
├── .gitignore
└── repo-pattern/
    ├── src/
    │   ├── config/
    │   │   ├── env.ts                              # dotenv loading + Zod validation
    │   │   └── logger.ts                           # Pino structured logger with redaction
    │   ├── constants/
    │   │   ├── error-codes.constants.ts            # Machine-readable error codes
    │   │   ├── http.constants.ts                   # HTTP status codes, headers, limits
    │   │   ├── messages.constants.ts               # Reusable response, validation, log messages
    │   │   ├── routes.constants.ts                 # Centralized route path constants
    │   │   └── index.ts                            # Constants barrel exports
    │   ├── controllers/
    │   │   ├── health.controller.ts                # Health endpoint HTTP handler
    │   │   └── example.controller.ts               # Example resource HTTP handlers (depends on IExampleService)
    │   ├── dtos/
    │   │   └── example.dto.ts                      # API response DTO contracts
    │   ├── mappers/
    │   │   └── example.mapper.ts                   # Domain model to DTO mappers
    │   ├── services/
    │   │   ├── interfaces/
    │   │   │   ├── health.service.interface.ts     # Health service abstraction
    │   │   │   └── example.service.interface.ts    # Example service abstraction
    │   │   ├── health.service.ts                   # Health liveness status logic
    │   │   └── example.service.ts                  # Business logic depending on IExampleRepository
    │   ├── repositories/
    │   │   ├── interfaces/
    │   │   │   ├── base.repository.interface.ts    # Generic base repository contracts
    │   │   │   └── example.repository.interface.ts # Example repository contract
    │   │   └── implementations/
    │   │       ├── base-in-memory.repository.ts    # Generic in-memory CRUD base repository
    │   │       └── in-memory-example.repository.ts # In-memory demonstration implementation
    │   ├── models/
    │   │   └── example.model.ts                    # Plain TypeScript domain model
    │   ├── routes/
    │   │   ├── health.routes.ts                    # /health route definitions
    │   │   ├── example.routes.ts                   # /api/v1/examples route definitions
    │   │   └── index.ts                            # Versioned API router (/api/v1)
    │   ├── middlewares/
    │   │   ├── error.middleware.ts                 # Centralized Express error handler
    │   │   ├── not-found.middleware.ts             # 404 handler for unknown routes
    │   │   ├── request-logger.middleware.ts        # Request ID + duration structured logging
    │   │   └── validate.middleware.ts              # Zod request validation middleware
    │   ├── validators/
    │   │   └── example.validator.ts                # Zod schemas for example endpoints
    │   ├── errors/
    │   │   └── app.error.ts                        # Custom operational AppError class
    │   ├── utils/
    │   │   ├── api-response.ts                     # Standardized response builders/senders
    │   │   └── request.util.ts                     # Request path sanitization helper
    │   ├── types/
    │   │   └── api-response.type.ts                # Generic API response TypeScript types
    │   ├── container.ts                            # Composition root (manual DI)
    │   ├── app.ts                                  # Express app factory (createApp)
    │   └── server.ts                               # HTTP server startup & graceful shutdown
    ├── tests/
    │   ├── unit/
    │   │   ├── health.service.test.ts
    │   │   ├── example.controller.test.ts
    │   │   ├── example.mapper.test.ts
    │   │   ├── example.service.test.ts
    │   │   ├── in-memory-example.repository.test.ts
    │   │   └── request.util.test.ts
    │   └── integration/
    │       ├── health.test.ts
    │       ├── example.test.ts
    │       └── error.test.ts
    ├── .env.example
    ├── .gitignore
    ├── .dockerignore
    ├── .prettierrc
    ├── .prettierignore
    ├── .editorconfig
    ├── eslint.config.js
    ├── playwright.config.ts
    ├── vitest.config.ts
    ├── tsconfig.json
    ├── tsconfig.build.json
    ├── Dockerfile
    ├── package.json
    ├── package-lock.json
    └── README.md
```

---

## Layer Responsibilities

| Layer                                            | Responsibility                                                                               | Rules                                                                                      |
| ------------------------------------------------ | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| **Routes** (`src/routes/`)                       | Define HTTP paths, HTTP verbs, and validation middleware.                                    | No business logic or data access.                                                          |
| **Controllers** (`src/controllers/`)             | Extract validated request data, call service interfaces, return standardized HTTP responses. | Depend on service interfaces (`I*Service`); no direct repository access or business logic. |
| **DTOs & Mappers** (`src/dtos/`, `src/mappers/`) | Define API response shapes and map domain models to DTOs.                                    | Keep internal domain entities decoupled from serialized API contracts.                     |
| **Services** (`src/services/`)                   | Implement business rules, map entities to DTOs, and orchestrate workflows.                   | Depend on repository interfaces only; no `req`/`res` objects or DB queries.                |
| **Repositories** (`src/repositories/`)           | Encapsulate data-access details behind interfaces.                                           | Swappable implementations without modifying services or controllers.                       |
| **Models** (`src/models/`)                       | Define plain TypeScript application entities.                                                | Independent of ORM/database schemas.                                                       |
| **Composition Root** (`src/container.ts`)        | Instantiate concrete repositories, services, and controllers and wire dependencies.          | Supports test overrides cleanly without modifying production code.                         |

---

## Repository Pattern & Request Flow

The Repository Pattern places an interface (`IExampleRepository`) between the business logic (`ExampleService`) and the persistence mechanism (`InMemoryExampleRepository` or a future database implementation). Services depend only on abstractions (Dependency Inversion Principle), keeping the core application database-independent and easy to unit test with mocks.

```mermaid
flowchart LR
    Client["HTTP Client"] --> Router["Express Router"]
    Router --> Validator["Zod Validate Middleware"]
    Validator --> Controller["Controller"]
    Controller --> Service["Service"]
    Service --> RepoInterface["Repository Interface"]
    RepoInterface -. implemented by .-> RepoImpl["Repository Implementation"]
    RepoImpl --> DataSource["Data Source (In-Memory / DB)"]
```

---

## Dependency Injection

This template uses **manual constructor-based dependency injection** wired in `src/container.ts` rather than a third-party DI container:

1. `createContainer(overrides)` instantiates the repository, injects it into the service constructor, and injects the service into the controller constructor.
2. `createApp(container)` receives the wired container so integration tests can pass mock repositories or services via `createContainer({ exampleRepository: mockRepo })`.
3. Unit tests instantiate services directly with mock implementations of repository interfaces.

---

## Environment Configuration

Environment variables are loaded with `dotenv` and validated at startup using Zod in `src/config/env.ts`. Invalid values stop application startup immediately with a clear error message. Never read `process.env` directly outside `src/config/env.ts`.

| Variable       | Description                                                                   | Default                       |
| -------------- | ----------------------------------------------------------------------------- | ----------------------------- |
| `NODE_ENV`     | Runtime environment (`development`, `test`, `production`)                     | `development`                 |
| `PORT`         | HTTP listening port (`1`–`65535`)                                             | `3000`                        |
| `SERVICE_NAME` | Service identifier returned by `/health` and logger metadata                  | `repository-pattern-template` |
| `LOG_LEVEL`    | Pino log level (`fatal`, `error`, `warn`, `info`, `debug`, `trace`, `silent`) | `info`                        |
| `CORS_ORIGIN`  | Allowed origin or comma-separated list of origins (or `*`)                    | `http://localhost:5173`       |

---

## Local Development

### 1. Clone and Install Dependencies

**Windows (PowerShell):**

```powershell
git clone <repository-url>
cd Common/repo-pattern
Copy-Item .env.example .env
npm ci
```

**Linux / macOS:**

```bash
git clone <repository-url>
cd Common/repo-pattern
cp .env.example .env
npm ci
```

### 2. Run in Development Mode

```bash
npm run dev
```

The server watches `src/server.ts` with `tsx` and starts at `http://localhost:3000` (or the `PORT` set in `.env`).

### 3. Build and Run Production Output

```bash
npm run build
npm start
```

---

## Available npm Scripts

| Script                     | Description                                                    |
| -------------------------- | -------------------------------------------------------------- |
| `npm run dev`              | Start development server with hot-reload via `tsx watch`       |
| `npm run build`            | Compile `src/` to `dist/` using `tsconfig.build.json`          |
| `npm start`                | Run the compiled production server (`node dist/server.js`)     |
| `npm run typecheck`        | Run TypeScript type checking across `src/` and `tests/`        |
| `npm run lint`             | Run ESLint across the repository                               |
| `npm run lint:fix`         | Run ESLint and auto-fix issues                                 |
| `npm run format`           | Format files with Prettier                                     |
| `npm run format:check`     | Verify formatting with Prettier                                |
| `npm test`                 | Run all unit tests (Vitest) and integration tests (Playwright) |
| `npm run test:unit`        | Run Vitest unit tests once                                     |
| `npm run test:integration` | Run Playwright HTTP integration tests                          |
| `npm run test:watch`       | Run Vitest unit tests in interactive watch mode                |
| `npm run test:coverage`    | Run Vitest unit tests with coverage reports (`coverage/`)      |

---

## API Endpoints

### `GET /health`

Liveness check outside `/api/v1`. Sets `Cache-Control: no-store` headers and exposes no sensitive configuration.

**Response (`200 OK`):**

```json
{
  "success": true,
  "message": "Service is healthy",
  "data": {
    "service": "repository-pattern-template",
    "status": "UP",
    "timestamp": "2026-01-01T00:00:00.000Z",
    "uptime": 120
  }
}
```

### `GET /api/v1/examples`

Returns all sample records from the repository.

**Response (`200 OK`):**

```json
{
  "success": true,
  "message": "Examples retrieved successfully",
  "data": [
    {
      "id": "11111111-1111-4111-8111-111111111111",
      "name": "Repository Pattern Example",
      "description": "Demonstrates decoupling business logic from data access via an interface.",
      "createdAt": "2026-01-01T00:00:00.000Z"
    }
  ]
}
```

### `GET /api/v1/examples/:id`

Returns a single example by UUID.

**Response (`200 OK`):**

```json
{
  "success": true,
  "message": "Example retrieved successfully",
  "data": {
    "id": "11111111-1111-4111-8111-111111111111",
    "name": "Repository Pattern Example",
    "description": "Demonstrates decoupling business logic from data access via an interface.",
    "createdAt": "2026-01-01T00:00:00.000Z"
  }
}
```

**Response (`400 Bad Request` – Invalid UUID):**

```json
{
  "success": false,
  "message": "Validation failed",
  "error": {
    "code": "VALIDATION_ERROR",
    "details": [
      {
        "location": "params",
        "path": "id",
        "message": "Example ID must be a valid UUID"
      }
    ]
  }
}
```

**Response (`404 Not Found` – Unknown ID or Route):**

```json
{
  "success": false,
  "message": "Example with ID '99999999-9999-4999-8999-999999999999' was not found",
  "error": {
    "code": "NOT_FOUND"
  }
}
```

---

## Testing

Tests run with Vitest (unit tests) and Playwright `APIRequestContext` (HTTP integration tests) without needing an external database, browser binaries, or a manually started HTTP server:

```bash
# Run all unit and integration tests
npm test

# Run only unit tests or only integration tests
npm run test:unit
npm run test:integration

# Run unit tests with coverage
npm run test:coverage
```

- **Unit tests** (`tests/unit/`) use Vitest to verify `HealthService` and `ExampleService` with mock repository implementations.
- **Integration tests** (`tests/integration/`) use Playwright (`@playwright/test`) against an ephemeral in-process Express server created by `createApp()`, testing `/health`, `/favicon.ico`, `/api/v1/examples`, validation errors, 404 responses, malformed JSON, and safe 500 error responses.

---

## Docker

Build and run the multi-stage production container (uses `node:22-alpine`, non-root `node` user, production dependencies only):

```bash
# Run from inside repo-pattern/ (or pass ./repo-pattern from the repository root)
docker build -t smarthire-node-template .
docker run --rm -p 3000:3000 -e SERVICE_NAME=my-service smarthire-node-template
```

Verify the container health endpoint:

**Windows (PowerShell):**

```powershell
Invoke-RestMethod http://localhost:3000/health
```

**Linux / macOS:**

```bash
curl http://localhost:3000/health
```

---

## Replacing the In-Memory Repository with a Database Implementation

1. Install your database client or ORM in your target microservice (e.g., `pg`, Prisma, Mongoose).
2. Create a new implementation in `src/repositories/implementations/`, for example `postgres-example.repository.ts`, implementing `IExampleRepository`.
3. Map database rows/documents to the plain domain `Example` model inside the repository so database types never leak into services or controllers.
4. Update `src/container.ts` to instantiate the new repository implementation instead of `InMemoryExampleRepository`:

```ts
const exampleRepository = overrides.exampleRepository ?? new PostgresExampleRepository(pool);
```

`ExampleService`, `ExampleController`, and `example.routes.ts` require **no changes**.

---

## Adding a New Feature Module

Suppose you are adding a `jobs` module:

1. **Model**: Create `src/models/job.model.ts`.
2. **Repository Interface**: Create `src/repositories/interfaces/job.repository.interface.ts`.
3. **Repository Implementation**: Create `src/repositories/implementations/<source>-job.repository.ts`.
4. **Validator**: Create `src/validators/job.validator.ts` with Zod schemas.
5. **Service**: Create `src/services/job.service.ts` accepting `IJobRepository` in its constructor.
6. **Controller**: Create `src/controllers/job.controller.ts` accepting `JobService` in its constructor.
7. **Routes**: Create `src/routes/job.routes.ts` and mount it in `src/routes/index.ts`.
8. **Composition Root**: Wire the new repository, service, and controller in `src/container.ts`.
9. **Tests**: Add unit tests in `tests/unit/` and integration tests in `tests/integration/`.

---

## Removing the Example Module

Once you have added your domain module(s), remove the demonstration files:

1. Delete:
   - `src/models/example.model.ts`
   - `src/repositories/interfaces/example.repository.interface.ts`
   - `src/repositories/implementations/in-memory-example.repository.ts`
   - `src/validators/example.validator.ts`
   - `src/services/example.service.ts`
   - `src/controllers/example.controller.ts`
   - `src/routes/example.routes.ts`
   - `tests/unit/example.service.test.ts`
   - `tests/integration/example.test.ts`
2. Remove the `example*` references from `src/routes/index.ts`, `src/container.ts`, and `tests/integration/error.test.ts`.
3. Run `npm run typecheck && npm run lint && npm test` to confirm everything is clean.

---

## Configuring and Using as a GitHub Template Repository

### Maintainer Setup (One-Time)

1. Push the repository to GitHub (keeping `repo-pattern/` as a standalone template directory or extracting it to a dedicated template repo).
2. If hosting a dedicated template repository on GitHub, open **Settings → General** and check **Template repository**.

### Creating a New Microservice from `repo-pattern`

1. Copy the `repo-pattern/` directory into your new microservice repository (or use **Use this template** if published in its own template repository).
2. Update the copied service files:
   - `package.json` (`name`, `description`)
   - `.env.example` (`SERVICE_NAME`)
   - `README.md` (service-specific details)

---

## Integrating into an Existing Service Repository (Feature Branch)

If a microservice repository already exists and you want to adopt this template structure safely:

```bash
# 1. Create a feature branch in your existing service repo
git checkout -b chore/adopt-repository-pattern-template

# 2. Add the template repository as a temporary remote
git remote add template <template-repo-url>
git fetch template

# 3. Merge or copy files from the template branch (for unrelated histories)
git merge template/main --allow-unrelated-histories

# 4. Resolve any conflicts (package.json, .env.example, README.md), remove the remote
git remote remove template

# 5. Install dependencies and verify
npm ci
npm run typecheck
npm run lint
npm run format:check
npm test
npm run build
```

Open a Pull Request from `chore/adopt-repository-pattern-template` into `main` for team review.

---

## Coding Conventions & Contribution Guidelines

- Use ES Module relative imports with `.js` extensions (required by NodeNext resolution).
- Keep TypeScript `strict` mode satisfied; never use `any`.
- Keep controllers thin and services independent of Express (`Request`/`Response`) and database drivers.
- Always validate external input with Zod and throw `AppError` for operational errors.
- Ensure all checks pass before opening a pull request:

```bash
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
```
