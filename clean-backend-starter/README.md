# SmartHire – Node.js Clean Architecture Microservice Template

A reusable, database-independent Node.js + Express + TypeScript microservice starter following **Clean Architecture**, with repository abstractions, manual constructor-based dependency injection, DTO mapping, centralized error handling, structured logging, and Vitest unit testing.

---

## Project Overview

SmartHire consists of seven independent backend microservices and a separate frontend. This template provides a consistent starting point for services that adopt Clean Architecture, including the Identity Service. It can be reused to initialize future services without rebuilding common architectural components.

The starter includes a demonstration Task workflow to show how an HTTP request passes through the presentation layer, application use case, domain repository contract, and infrastructure implementation. The example uses in-memory persistence and does not require an external database.

### Purpose of This Template

- Standardize the Clean Architecture folder structure across participating SmartHire microservices.
- Separate domain rules, application workflows, infrastructure details, and HTTP handling.
- Enforce the Dependency Inversion Principle through repository interfaces.
- Provide reusable generic repository, use-case, and mapper contracts.
- Standardize input validation, DTO mapping, success responses, and error responses.
- Provide structured request logging, request IDs, and a basic health endpoint.
- Enable isolated unit testing with fake repositories and no external database.
- Allow teams to replace demonstration functionality with service-specific features.

---

## Technology Stack

| Category | Technology |
| --- | --- |
| Runtime | Node.js |
| Web Framework | Express.js |
| Language | TypeScript |
| Package Manager | npm |
| Environment Configuration | dotenv + Zod |
| Input Validation | Zod |
| Structured Logging | Pino + pino-http |
| Development Runner | tsx |
| Dependency Injection | Manual constructor-based DI |
| Demonstration Persistence | JavaScript Map (in-memory) |
| Unit Testing | Vitest |

---

## Prerequisites

- **Node.js:** A supported version compatible with the dependencies in `package.json` (Node.js 22 LTS is a recommended starting point).
- **npm:** A version compatible with `package-lock.json`.
- **Git:** For cloning the shared repository and creating feature branches.
- No MongoDB, PostgreSQL, or other external database is required to run the demonstration workflow.

Verify your local environment:

```bash
node -v
npm -v
git --version
```

---

## Folder Structure

The following tree shows the core starter structure. Additional project configuration files may be present in the repository.

```text
clean-backend-starter/
├── src/
│   ├── domain/
│   │   ├── entities/
│   │   │   └── task.entity.ts                  # Task entity and domain rules
│   │   └── repositories/
│   │       ├── base.repository.ts              # Generic repository contracts
│   │       └── task.repository.ts              # Task-specific repository contract
│   ├── application/
│   │   ├── interfaces/
│   │   │   ├── use-case.interface.ts           # Generic use-case contract
│   │   │   └── mapper.interface.ts             # Generic mapper contract
│   │   ├── dtos/
│   │   │   └── task.dto.ts                     # Task input and output DTOs
│   │   ├── mappers/
│   │   │   └── task.mapper.ts                  # Input and output mapping
│   │   └── use-cases/
│   │       ├── create-task.use-case.ts         # Create Task workflow
│   │       └── get-task.use-case.ts            # Retrieve Task workflow
│   ├── infrastructure/
│   │   ├── config/
│   │   │   └── env.ts                          # Environment loading and validation
│   │   ├── logging/
│   │   │   └── logger.ts                       # Pino logger configuration
│   │   └── repositories/
│   │       └── in-memory-task.repository.ts     # In-memory repository implementation
│   ├── presentation/
│   │   ├── controllers/
│   │   │   └── task.controller.ts              # Task HTTP handlers
│   │   ├── routes/
│   │   │   └── task.routes.ts                  # Task API routes
│   │   ├── validators/
│   │   │   └── task.schema.ts                  # Task request validation
│   │   └── middlewares/
│   │       ├── error.middleware.ts             # Centralized error handling
│   │       └── request-logger.ts               # Request IDs and request logging
│   ├── shared/
│   │   ├── errors/
│   │   │   └── app.error.ts                     # Reusable application errors
│   │   └── responses/
│   │       └── api-response.ts                 # Standard success and error builders
│   ├── composition/
│   │   └── container.ts                        # Composition root and dependency wiring
│   ├── app.ts                                  # Express application factory
│   └── server.ts                               # HTTP startup and shutdown
├── tests/
│   ├── fakes/                                  # Fake repository implementations
│   └── unit/
│       └── create-task.test.ts                  # CreateTaskUseCase unit tests
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

---

## Clean Architecture Layer Responsibilities

| Layer | Responsibility | Dependency Rules |
| --- | --- | --- |
| **Domain** (`src/domain/`) | Defines business entities, domain rules, and repository contracts. | Independent of Express, database drivers, and outer layers. |
| **Application** (`src/application/`) | Implements use cases, application workflows, DTOs, and mapping contracts. | Depends on domain abstractions, not concrete database implementations. |
| **Infrastructure** (`src/infrastructure/`) | Implements repository contracts, environment configuration, logging, and external technical details. | Implements inner-layer abstractions. Database-specific logic stays here. |
| **Presentation** (`src/presentation/`) | Handles HTTP routing, validation, controllers, and middleware. | Calls application use cases and translates outcomes into HTTP responses. |
| **Shared** (`src/shared/`) | Provides reusable application errors and response utilities. | Keep framework-specific utilities out of the domain and application layers. |
| **Composition Root** (`src/composition/`) | Creates concrete implementations and injects them into use cases and controllers. | Centralizes dependency wiring so inner layers remain independent of implementation details. |

### Dependency Rule

Source-code dependencies should point toward the inner business layers. Domain entities and repository contracts must not import infrastructure repositories or Express controllers. Application use cases receive their dependencies through interfaces rather than constructing concrete infrastructure classes.

```mermaid
flowchart TD
    P[Presentation] --> A[Application]
    A --> D[Domain]
    I[Infrastructure] --> D
    C[Composition Root] --> P
    C --> A
    C --> I
```

This diagram describes the direction of source-code dependencies, not the sequence of runtime operations.

---

## Repository Contract and Dummy Request Workflow

The demonstration feature uses `ITaskRepository` to separate the Task use cases from persistence details. `InMemoryTaskRepository` implements this contract using a JavaScript `Map`.

### Create Task Request Flow

```mermaid
flowchart TD
    Client[HTTP Client] --> Route[Task Route]
    Route --> Controller[Task Controller]
    Controller -->|Validated request body| UseCase[CreateTaskUseCase]
    UseCase --> Input[Task Input Mapper]
    Input --> UseCase
    UseCase --> Entity[Task Entity and Domain Validation]
    Entity --> UseCase
    UseCase --> Repo[Injected Repository Implementation]
    Repo --> Store[In-Memory Map]
    Store --> Repo
    Repo --> UseCase
    UseCase --> Output[Task Output Mapper]
    Output --> UseCase
    UseCase -->|TaskOutput| Controller
    Controller --> Response[Standard HTTP Response]
```

At compile time, the use case depends on `ITaskRepository`. At runtime, it calls the concrete repository object supplied by the composition root. TypeScript interfaces are contracts, not executable runtime components.

The dummy workflow demonstrates:

- Creating a task with a title and description.
- Validating the minimum title length through domain rules.
- Generating a unique task identifier.
- Assigning the initial `PENDING` status.
- Saving the task through a repository abstraction.
- Mapping the entity into an output DTO.
- Retrieving an existing task by its identifier.
- Returning standardized error responses for invalid input or missing resources.

---

## Reusable Generic Components

| Component | Purpose |
| --- | --- |
| `IBaseRepository<TEntity, TId>` | Provides shared repository operations through generic contracts. |
| `IReadRepository<TEntity, TId>` | Defines read operations. |
| `ICreateRepository<TEntity>` | Defines entity creation operations. |
| `IUpdateRepository<TEntity, TUpdate, TId>` | Defines update operations when required by a feature. |
| `IDeleteRepository<TId>` | Defines delete operations when required by a feature. |
| `IUseCase<TInput, TOutput>` | Standardizes execution of application use cases. |
| `IMapper<TSource, TDestination>` | Standardizes conversion between input, entity, and output representations. |
| `ApiResponse` | Builds consistent success and error response objects. |
| `AppError` | Provides a reusable base for operational application errors. |

Repository contracts should expose only the operations required by the use case. Avoid forcing every repository to implement unnecessary CRUD methods. Coordinate shared repository contract changes with the team responsible for SCRUM-8.

A feature-specific repository can extend the common contract:

```typescript
export interface ITaskRepository extends IBaseRepository<Task> {}
```

A generic contract defines what an implementation must support; it does not contain database access logic.

---

## Dependency Injection

The template uses **manual constructor-based dependency injection** rather than a third-party DI container.

`src/composition/container.ts` is responsible for creating and connecting the repository, mappers, use cases, and controllers. `createApp(repository?)` supports supplying a repository override.

The composition root injects both mappers into the create task use case.

```typescript
const repository = new InMemoryTaskRepository();
const createTaskUseCase = new CreateTaskUseCase(
  repository,
  new TaskInputMapper(),
  new TaskOutputMapper(),
  randomUUID
);
```

This approach makes it possible to replace the repository with a database-backed implementation or a fake repository without changing the use case when the contract and business requirements remain unchanged.

---

## DTOs and Mappers

Data Transfer Objects define the data entering and leaving an application use case. Mappers keep entity representations separate from external response structures.

| DTO | Responsibility |
| --- | --- |
| `CreateTaskInput` | Contains the title and description required to create a task. |
| `GetTaskInput` | Contains the task identifier. |
| `TaskOutput` | Exposes the task ID, title, description, status, and creation timestamp. |

The controller validates requests with Zod and passes the parsed data directly to the use case. `CreateTaskUseCase` calls `TaskInputMapper` to trim the title and description before calling `Task.create`. Both task use cases call `TaskOutputMapper` to select the response fields and convert `createdAt` to an ISO string.

---

## Environment Configuration

Environment loading and validation are centralized in `src/infrastructure/config/env.ts`. Use `.env.example` as the source of truth for supported environment variables and defaults.

| Variable | Purpose |
| --- | --- |
| `PORT` | HTTP listening port; examples in this README use `3000`. |
| `SERVICE_NAME` | Service identifier used by the health endpoint and logger. |

Keep real credentials and secrets in local environment configuration or the deployment environment. Never commit `.env` to GitHub.

---

## Local Development

### 1. Clone and Enter the Starter Directory

```bash
git clone https://github.com/Team-SmartHire-AI/Common.git
cd Common
git branch -a
```

If the starter has not yet been merged into the default branch, switch to the published starter branch before continuing. For example, if the branch is available:

```bash
git switch feature/scrum-9-clean-boilerplate
```

```bash
cd clean-backend-starter
npm ci
```

Run npm commands from the directory containing `package.json`, not the parent workspace. `npm ci` restores dependencies using the lockfile; do not copy or commit `node_modules`.

### 2. Configure the Environment

**Linux / macOS:**

```bash
cp .env.example .env
```

**Windows (PowerShell):**

```powershell
Copy-Item .env.example .env
```

Review the values before starting the service. Keep a different port for each locally running microservice.

### 3. Run in Development Mode

```bash
npm run dev
```

The development script uses `tsx watch src/server.ts` to run TypeScript and restart the server when watched source files change.

Keep the server terminal running and use a second terminal to test endpoints.

### 4. Verify the Service

```bash
curl -i --max-time 5 http://localhost:3000/health
npm test
```

The health request should return HTTP `200 OK`. The unit test command runs separately and does not require a running HTTP server.

---

## Available Development Commands

| Command | Description |
| --- | --- |
| `npm ci` | Install dependencies using `package-lock.json`. |
| `npm run dev` | Start the development server using `tsx watch`. |
| `npm run format:check` | Check source, tests, and project configuration with Prettier. |
| `npm run lint` | Check for code issues with ESLint. |
| `npm test` | Run the Vitest unit tests once. |
| `npx vitest` | Run Vitest in watch mode during development. |
| `npx tsc --noEmit` | Check TypeScript types without emitting compiled files. |

Refer to the starter's `package.json` for any additional project scripts.

---

## API Endpoints

The following endpoints belong to the demonstration workflow. Response examples are illustrative; generated identifiers, timestamps, and uptime values vary at runtime.

| Method | Endpoint | Purpose | Expected Success Status |
| --- | --- | --- | --- |
| GET | `/health` | Check service liveness. | `200 OK` |
| POST | `/api/v1/tasks` | Create a new demonstration task. | `201 Created` |
| GET | `/api/v1/tasks/:id` | Retrieve a task by ID. | `200 OK` |

### `GET /health`

Checks whether the HTTP service is available. It is a liveness endpoint, not a database readiness check.

```bash
curl -i --max-time 5 http://localhost:3000/health
```

**Example response (`200 OK`):**

```json
{
  "success": true,
  "message": "Service is healthy",
  "data": {
    "status": "UP",
    "service": "clean-backend-boilerplate",
    "uptime": 120.5
  }
}
```

### `POST /api/v1/tasks`

Creates a new task and saves it using the injected repository implementation.

```bash
curl -i --max-time 5 -X POST http://localhost:3000/api/v1/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Learn Clean Architecture",
    "description": "Build a reusable boilerplate"
  }'
```

**Example response (`201 Created`):**

```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "id": "11111111-1111-4111-8111-111111111111",
    "title": "Learn Clean Architecture",
    "description": "Build a reusable boilerplate",
    "status": "PENDING",
    "createdAt": "2026-12-15T10:00:00.000Z"
  }
}
```

### `GET /api/v1/tasks/:id`

Returns a task matching the supplied identifier. Replace `<task-id>` with the actual ID returned by the create endpoint.

```bash
curl -i --max-time 5 "http://localhost:3000/api/v1/tasks/<task-id>"
```

**Illustrative response (`200 OK`):**

```json
{
  "success": true,
  "message": "Task retrieved successfully",
  "data": {
    "id": "11111111-1111-4111-8111-111111111111",
    "title": "Learn Clean Architecture",
    "description": "Build a reusable boilerplate",
    "status": "PENDING",
    "createdAt": "2026-12-15T10:00:00.000Z"
  }
}
```

### Error Responses

| Status | Scenario |
| --- | --- |
| `400 Bad Request` | Invalid request data or a failed validation rule. |
| `404 Not Found` | Requested task or HTTP route does not exist. |
| `500 Internal Server Error` | An unexpected application failure. |

The task repository stores records in process memory. Restarting the service clears the demonstration data. Each service instance has its own independent store.

---

## Standard API Response Format

All demonstration endpoints use the reusable `ApiResponse` class to maintain a consistent response structure.

**Success:**

```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": {}
}
```

**Error:**

```json
{
  "success": false,
  "message": "Route not found",
  "error": {
    "code": "ROUTE_NOT_FOUND"
  }
}
```

Controllers choose the appropriate HTTP status code and use the response builder to produce the response body. Application use cases should not depend on Express request or response objects.

---

## Centralized Error Handling

Reusable operational errors are defined in `src/shared/errors/app.error.ts`. The centralized error middleware is registered after routes and the not-found handler.

- Validate external input before executing the use case.
- Enforce business invariants within the domain and application layers.
- Throw or propagate application errors for expected failures.
- Translate errors into appropriate HTTP statuses and standardized response bodies at the presentation boundary.
- Do not expose stack traces, credentials, or internal infrastructure details to clients.

---

## Structured Logging and Basic Observability

Pino and pino-http provide structured logging through the infrastructure logger and request-logging middleware.

The request logger generates a UUID for each request passing through it and adds it to the response using the `X-Request-ID` header. Request-completion logging records the request ID, HTTP method, status code, response duration, and outcome.

The logging level is selected according to the request outcome:

| Outcome | Log Level |
| --- | --- |
| Successful response (below HTTP 400) | `info` |
| Client error (HTTP 400–499) | `warn` |
| Server error (HTTP 500+) or logged request error | `error` |

Inspect response headers with:

```bash
curl -i --max-time 5 http://localhost:3000/health
```

**Security rules:** Never log passwords, OTPs, access tokens, refresh tokens, authorization headers, or complete request bodies. Keep structured error details safe and avoid passing unfiltered sensitive objects directly to the logger.

The `/health` endpoint and request logs provide basic operational visibility. They are not a full metrics, distributed tracing, or monitoring platform.

---

## Unit Testing

The starter uses **Vitest for unit testing only**. Unit tests verify application behavior independently of Express and external databases using fake repository implementations.

```bash
npm test
```

The current demonstrated test file is `tests/unit/create-task.test.ts`.

| Test Case | Purpose |
| --- | --- |
| Creates a task successfully | Verifies the Create Task use case with a fake repository. |
| Rejects an invalid title | Verifies that invalid task input is rejected. |

The application use case receives the fake repository through its constructor, so the test does not require a database connection or running HTTP server.

```mermaid
flowchart LR
    Test[Vitest Unit Test] --> UseCase[CreateTaskUseCase]
    UseCase --> Fake[Injected Fake Repository]
    Fake --> Memory[Temporary Test Data]
```

The last shared Vitest run reported one test file and two passing tests. Unit test success does not establish that the HTTP routes, middleware, or full application startup work correctly. The manual curl checks above should be performed separately before merging.

Automated integration testing and end-to-end testing are outside the current template scope.

---

## Replacing the In-Memory Repository with a Database Implementation

When adopting the starter in a real microservice:

1. Select the database and install its client or ORM in the target service.
2. Create an implementation in `src/infrastructure/repositories/` that implements the appropriate domain repository interface.
3. Keep database-specific queries and persistence mapping inside infrastructure. Convert database records into domain entities before returning them.
4. Update `src/composition/container.ts` to inject the new repository implementation into the use cases.
5. Retain the existing unit tests with fake repositories, and add tests for the new business behavior as needed.

For example, replace the in-memory implementation with a PostgreSQL or MongoDB repository while preserving `ITaskRepository`. The domain and application use cases do not need to change when the repository contract and business requirements remain the same. A real database implementation may additionally require connection configuration and shutdown handling.

---

## Adding a New Feature Module

Suppose the Identity Service needs a user registration feature:

1. **Domain Entity:** Create `src/domain/entities/user.entity.ts` with user-specific domain rules.
2. **Repository Contract:** Create `src/domain/repositories/user.repository.ts` with the operations required by user use cases.
3. **DTOs:** Create registration input and output DTOs in `src/application/dtos/`.
4. **Mappers:** Create user mappers in `src/application/mappers/`.
5. **Use Case:** Create `src/application/use-cases/register-user.use-case.ts`, depending on the user repository interface.
6. **Infrastructure:** Implement the user repository in `src/infrastructure/repositories/` and add any required external adapters.
7. **Presentation:** Create a controller and routes, validating external input before invoking the use case.
8. **Composition Root:** Wire the concrete repository, mappers, use case, and controller in `src/composition/container.ts`.
9. **Unit Tests:** Add a fake user repository and tests for successful registration and business rule failures.
10. **Verification:** Mount the routes in `src/app.ts` and verify type checking, unit tests, and manual HTTP requests.

These steps are an adoption example, not a claim that registration is implemented in the starter.

---

## Reusing the Starter in Another SmartHire Microservice

The starter is designed to be shared as a directory in the SmartHire `Common` repository.

1. Clone `Common` and check out the team-approved branch containing the starter.
2. Clone or create the target microservice repository separately.
3. Create a feature branch in the target repository.
4. Copy the starter source and configuration into the target repository, excluding `.git`, `node_modules`, `.env`, and generated files.
5. Update `package.json` with the service-specific name and description, and update `.env.example` with the service identifier and local port.
6. Run `npm install --package-lock-only` if the package metadata or dependency manifest was changed, then run `npm ci`.
7. Implement service-specific entities, repository contracts, use cases, DTOs, mappers, infrastructure, and presentation handlers.
8. Remove the demonstration Task module and replace it with service-specific unit tests.
9. Verify the service before opening a pull request.

Example copy command, assuming the target repository already exists and both paths have been checked:

```bash
rsync -av --exclude='.git' --exclude='node_modules' --exclude='.env' \
  --exclude='dist' --exclude='coverage' \
  /path/to/Common/clean-backend-starter/ /path/to/target-service/
```

Review existing files before copying into a non-empty repository because files with matching names may be overwritten. Preserve the target service's own Git history. Do not initialize a second Git repository inside it.

---

## Removing the Demonstration Task Module

After implementing the target service's own business features, remove the Task-specific files:

- `src/domain/entities/task.entity.ts`
- `src/domain/repositories/task.repository.ts`
- `src/application/dtos/task.dto.ts`
- `src/application/mappers/task.mapper.ts`
- `src/application/use-cases/create-task.use-case.ts`
- `src/application/use-cases/get-task.use-case.ts`
- `src/infrastructure/repositories/in-memory-task.repository.ts`
- `src/presentation/controllers/task.controller.ts`
- `src/presentation/routes/task.routes.ts`
- `src/presentation/validators/task.schema.ts`
- Task-specific fake repositories and unit tests.

Remove Task-related dependency wiring from `src/composition/container.ts` and route registration from `src/app.ts`. Remove any temporary debugging endpoints. Keep the common repository contracts, use-case and mapper interfaces, logging, environment configuration, shared errors, response builders, health endpoint, and unit testing setup.

---

## Coding Conventions and Contribution Guidelines

- Follow the Clean Architecture dependency rule; inner layers must not depend on outer implementations.
- Keep controllers thin and put application workflows inside use cases.
- Keep domain entities independent of Express and database schemas.
- Prefer explicit TypeScript types and avoid unnecessary `any` usage.
- Use constructor injection for dependencies and wire implementations at the composition root.
- Use DTOs and mappers to control the data exposed across boundaries.
- Keep repository interfaces focused and follow the team's agreed repository contracts.
- Use the existing module import conventions and TypeScript configuration consistently.
- Never commit secrets, `node_modules`, or generated output.
- Write unit tests for application use cases and important domain rules.

### Before Opening a Pull Request

```bash
npm ci
npx tsc --noEmit
npm test
```

Start the service in a separate terminal:

```bash
npm run dev
```

Verify `/health`, task creation, task retrieval, error responses, and safe structured request logging manually. Review staged changes and confirm the demonstration works from a clean installation before merging into the default branch.

---

## Current Scope

This starter establishes the Clean Architecture foundation, generic contracts, a dummy Task workflow, standardized response and error handling, structured logging, and isolated unit testing. Service-specific persistence, authentication, authorization, production deployment, and automated integration or end-to-end testing are not established by this starter README.
