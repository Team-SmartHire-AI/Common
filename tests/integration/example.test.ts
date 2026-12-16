import type { Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import {
  type APIRequestContext,
  expect,
  request as playwrightRequest,
  test,
} from '@playwright/test';
import { createApp } from '../../src/app.js';
import {
  API_ROUTES,
  ERROR_CODES,
  HTTP_STATUS,
  RESPONSE_MESSAGES,
} from '../../src/constants/index.js';

const EXAMPLES_BASE_PATH = `${API_ROUTES.API_V1_PREFIX}${API_ROUTES.EXAMPLES}`;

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
      const response = await apiContext.get(EXAMPLES_BASE_PATH);
      const body = (await response.json()) as {
        success: boolean;
        message: string;
        data: Array<Record<string, unknown>>;
      };

      expect(response.status()).toBe(HTTP_STATUS.OK);
      expect(response.headers()['content-type']).toMatch(/application\/json/);
      expect(body.success).toBe(true);
      expect(body.message).toBe(RESPONSE_MESSAGES.EXAMPLES_RETRIEVED);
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
      const response = await apiContext.get(`${EXAMPLES_BASE_PATH}/${targetId}`);
      const body = await response.json();

      expect(response.status()).toBe(HTTP_STATUS.OK);
      expect(body).toMatchObject({
        success: true,
        message: RESPONSE_MESSAGES.EXAMPLE_RETRIEVED,
        data: {
          id: targetId,
          name: 'Dependency Injection Example',
        },
      });
    });

    test('returns 404 Not Found for a valid UUID that does not exist', async () => {
      const missingId = '99999999-9999-4999-8999-999999999999';
      const response = await apiContext.get(`${EXAMPLES_BASE_PATH}/${missingId}`);
      const body = await response.json();

      expect(response.status()).toBe(HTTP_STATUS.NOT_FOUND);
      expect(body).toEqual({
        success: false,
        message: RESPONSE_MESSAGES.exampleNotFound(missingId),
        error: {
          code: ERROR_CODES.NOT_FOUND,
        },
      });
    });

    test('returns 400 Bad Request for an invalid ID format', async () => {
      const response = await apiContext.get(`${EXAMPLES_BASE_PATH}/not-a-valid-uuid`);
      const body = (await response.json()) as {
        success: boolean;
        message: string;
        error: { code: string; details: unknown };
      };

      expect(response.status()).toBe(HTTP_STATUS.BAD_REQUEST);
      expect(body.success).toBe(false);
      expect(body.message).toBe(RESPONSE_MESSAGES.VALIDATION_FAILED);
      expect(body.error.code).toBe(ERROR_CODES.VALIDATION_ERROR);
      expect(Array.isArray(body.error.details)).toBe(true);
    });
  });
});
