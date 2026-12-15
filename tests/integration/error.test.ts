import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../../src/app.js';
import { createContainer } from '../../src/container.js';
import type { IExampleRepository } from '../../src/repositories/interfaces/example.repository.interface.js';

describe('Centralized Error Handling', () => {
  it('returns 404 with standardized error response for unknown routes', async () => {
    const app = createApp();
    const response = await request(app).get('/api/v1/unknown-route');

    expect(response.status).toBe(404);
    expect(response.headers['content-type']).toMatch(/application\/json/);
    expect(response.body).toEqual({
      success: false,
      message: 'Route GET /api/v1/unknown-route not found',
      error: {
        code: 'NOT_FOUND',
      },
    });
  });

  it('returns 400 with standardized error response for malformed JSON', async () => {
    const app = createApp();
    const response = await request(app)
      .post('/api/v1/examples')
      .set('Content-Type', 'application/json')
      .send('{"invalidJson": ');

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      success: false,
      message: 'Malformed JSON in request body',
      error: {
        code: 'INVALID_JSON',
      },
    });
  });

  it('returns 500 without exposing stack traces or internal details on unexpected errors', async () => {
    const failingRepository: IExampleRepository = {
      findAll: async () => {
        throw new Error('Sensitive internal database failure');
      },
      findById: async () => null,
    };

    const container = createContainer({ exampleRepository: failingRepository });
    const app = createApp(container);

    const response = await request(app).get('/api/v1/examples');

    expect(response.status).toBe(500);
    expect(response.body).toEqual({
      success: false,
      message: 'Internal server error',
      error: {
        code: 'INTERNAL_SERVER_ERROR',
      },
    });
    expect(JSON.stringify(response.body)).not.toContain('Sensitive internal database failure');
    expect(response.body).not.toHaveProperty('stack');
    expect(response.body.error).not.toHaveProperty('stack');
  });
});
