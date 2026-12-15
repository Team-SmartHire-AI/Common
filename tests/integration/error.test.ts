import type { Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import {
  type APIRequestContext,
  expect,
  request as playwrightRequest,
  test,
} from '@playwright/test';
import type { Express } from 'express';
import { createApp } from '../../src/app.js';
import { createContainer } from '../../src/container.js';
import type { IExampleRepository } from '../../src/repositories/interfaces/example.repository.interface.js';

async function withTestServer(
  app: Express,
  fn: (apiContext: APIRequestContext) => Promise<void>,
): Promise<void> {
  let activeServer: Server | undefined;
  let apiContext: APIRequestContext | undefined;

  try {
    const server = await new Promise<Server>((resolve) => {
      const instance = app.listen(0, '127.0.0.1', () => resolve(instance));
    });
    activeServer = server;
    const { port } = server.address() as AddressInfo;
    apiContext = await playwrightRequest.newContext({
      baseURL: `http://127.0.0.1:${port}`,
    });
    await fn(apiContext);
  } finally {
    if (apiContext) {
      await apiContext.dispose();
    }
    if (activeServer) {
      await new Promise<void>((resolve, reject) => {
        activeServer?.close((err) => (err ? reject(err) : resolve()));
      });
    }
  }
}

test.describe('Centralized Error Handling', () => {
  test('returns 404 with standardized error response for unknown routes', async () => {
    const app = createApp();

    await withTestServer(app, async (apiContext) => {
      const response = await apiContext.get('/api/v1/unknown-route');
      const body = await response.json();

      expect(response.status()).toBe(404);
      expect(response.headers()['content-type']).toMatch(/application\/json/);
      expect(body).toEqual({
        success: false,
        message: 'Route GET /api/v1/unknown-route not found',
        error: {
          code: 'NOT_FOUND',
        },
      });
    });
  });

  test('returns 400 with standardized error response for malformed JSON', async () => {
    const app = createApp();

    await withTestServer(app, async (apiContext) => {
      const response = await apiContext.post('/api/v1/examples', {
        headers: { 'Content-Type': 'application/json' },
        data: '{"invalidJson": ',
      });
      const body = await response.json();

      expect(response.status()).toBe(400);
      expect(body).toEqual({
        success: false,
        message: 'Malformed JSON in request body',
        error: {
          code: 'INVALID_JSON',
        },
      });
    });
  });

  test('returns 500 without exposing stack traces or internal details on unexpected errors', async () => {
    const failingRepository: IExampleRepository = {
      findAll: async () => {
        throw new Error('Sensitive internal database failure');
      },
      findById: async () => null,
    };

    const container = createContainer({ exampleRepository: failingRepository });
    const app = createApp(container);

    await withTestServer(app, async (apiContext) => {
      const response = await apiContext.get('/api/v1/examples');
      const body = (await response.json()) as {
        success: boolean;
        message: string;
        error: Record<string, unknown>;
      };

      expect(response.status()).toBe(500);
      expect(body).toEqual({
        success: false,
        message: 'Internal server error',
        error: {
          code: 'INTERNAL_SERVER_ERROR',
        },
      });
      expect(JSON.stringify(body)).not.toContain('Sensitive internal database failure');
      expect(body).not.toHaveProperty('stack');
      expect(body.error).not.toHaveProperty('stack');
    });
  });
});
