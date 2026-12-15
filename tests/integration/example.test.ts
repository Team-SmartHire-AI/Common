import type { Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import {
  type APIRequestContext,
  expect,
  request as playwrightRequest,
  test,
} from '@playwright/test';
import { createApp } from '../../src/app.js';

test.describe('Example API (/api/v1/examples)', () => {
  let server: Server;
  let apiContext: APIRequestContext;

  test.beforeAll(async () => {
    const app = createApp();
    await new Promise<void>((resolve) => {
      server = app.listen(0, '127.0.0.1', () => resolve());
    });
    const { port } = server.address() as AddressInfo;
    apiContext = await playwrightRequest.newContext({
      baseURL: `http://127.0.0.1:${port}`,
    });
  });

  test.afterAll(async () => {
    await apiContext.dispose();
    await new Promise<void>((resolve, reject) => {
      server.close((err) => (err ? reject(err) : resolve()));
    });
  });

  test.describe('GET /api/v1/examples', () => {
    test('returns 200 OK with the list of sample records', async () => {
      const response = await apiContext.get('/api/v1/examples');
      const body = (await response.json()) as {
        success: boolean;
        message: string;
        data: Array<Record<string, unknown>>;
      };

      expect(response.status()).toBe(200);
      expect(response.headers()['content-type']).toMatch(/application\/json/);
      expect(body.success).toBe(true);
      expect(body.message).toBe('Examples retrieved successfully');
      expect(Array.isArray(body.data)).toBe(true);
      expect(body.data).toHaveLength(3);
      expect(body.data[0]).toMatchObject({
        id: '11111111-1111-4111-8111-111111111111',
        name: 'Repository Pattern Example',
      });
    });
  });

  test.describe('GET /api/v1/examples/:id', () => {
    test('returns 200 OK with the matching record for a valid existing ID', async () => {
      const targetId = '22222222-2222-4222-8222-222222222222';
      const response = await apiContext.get(`/api/v1/examples/${targetId}`);
      const body = await response.json();

      expect(response.status()).toBe(200);
      expect(body).toMatchObject({
        success: true,
        message: 'Example retrieved successfully',
        data: {
          id: targetId,
          name: 'Dependency Injection Example',
        },
      });
    });

    test('returns 404 Not Found for a valid UUID that does not exist', async () => {
      const missingId = '99999999-9999-4999-8999-999999999999';
      const response = await apiContext.get(`/api/v1/examples/${missingId}`);
      const body = await response.json();

      expect(response.status()).toBe(404);
      expect(body).toEqual({
        success: false,
        message: `Example with ID '${missingId}' was not found`,
        error: {
          code: 'NOT_FOUND',
        },
      });
    });

    test('returns 400 Bad Request for an invalid ID format', async () => {
      const response = await apiContext.get('/api/v1/examples/not-a-valid-uuid');
      const body = (await response.json()) as {
        success: boolean;
        message: string;
        error: { code: string; details: unknown };
      };

      expect(response.status()).toBe(400);
      expect(body.success).toBe(false);
      expect(body.message).toBe('Validation failed');
      expect(body.error.code).toBe('VALIDATION_ERROR');
      expect(Array.isArray(body.error.details)).toBe(true);
    });
  });
});
