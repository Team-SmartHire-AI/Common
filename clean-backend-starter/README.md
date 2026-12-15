# Clean Backend Boilerplate

A reusable Node.js and TypeScript backend starter following Clean Architecture principles.

## Technology Stack

- Node.js
- TypeScript
- Express.js
- Zod
- Pino
- Vitest

## Features

- Clean Architecture folder structure
- Generic repository contracts
- Generic use case and mapper interfaces
- Common API response format
- Centralized error handling
- Structured request logging
- Request ID generation
- Health check endpoint
- Manual dependency injection
- Unit testing

## Getting Started

Prerequisites: Node.js 22 or a compatible supported LTS version and npm.

1. Clone the repository.
2. Run `npm ci` to install dependencies.
3. Run `cp .env.example .env` to configure environment variables.
4. Run `npm run dev` to start the development server.

The default server address is `http://localhost:3000`.

## Architecture

| Layer | Responsibility |
|---|---|
| Domain | Entities, business rules and repository contracts |
| Application | Use cases, DTOs and mapping |
| Infrastructure | Database adapters, logging and configuration |
| Presentation | HTTP controllers, routes and middleware |
| Shared | Reusable errors and response utilities |
| Composition | Dependency injection and implementation wiring |

Inner layers must not depend on concrete outer-layer implementations.

## Dummy API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /health | Service liveness check |
| POST | /api/v1/tasks | Create a dummy task |
| GET | /api/v1/tasks/:id | Retrieve a dummy task |

The dummy workflow uses in-memory storage. All data is lost when the server restarts.

## Testing

- `npm test` — Run Vitest unit tests.
- `npm run typecheck` — Check TypeScript types.
- `npm run build` — Compile the production application.

## Creating a New Service

1. Generate a repository from the boilerplate template.
2. Update the service name and environment configuration.
3. Replace dummy entities, DTOs, use cases and controllers.
4. Implement the required repository adapter.
5. Update the composition root and routes.
6. Replace dummy tests with service-specific tests.
7. Remove dummy endpoints before production deployment.

## Security and Logging

Never log passwords, credentials, access tokens, refresh tokens, OTPs or complete request bodies.

Every HTTP request receives a request ID. Request completion logs include its outcome and response time.

## Repository Contract

Repository interfaces define the boundary between business logic and persistence. Concrete database implementations must remain in the infrastructure layer.

Changes to shared repository contracts should be agreed upon by the team before implementation.