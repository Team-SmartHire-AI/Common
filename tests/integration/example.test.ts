import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../../src/app.js';

describe('Example API (/api/v1/examples)', () => {
  const app = createApp();

  describe('GET /api/v1/examples', () => {
    it('returns 200 OK with the list of sample records', async () => {
      const response = await request(app).get('/api/v1/examples');

      expect(response.status).toBe(200);
      expect(response.headers['content-type']).toMatch(/application\/json/);
      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('Examples retrieved successfully');
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.data).toHaveLength(3);
      expect(response.body.data[0]).toMatchObject({
        id: '11111111-1111-4111-8111-111111111111',
        name: 'Repository Pattern Example',
      });
    });
  });

  describe('GET /api/v1/examples/:id', () => {
    it('returns 200 OK with the matching record for a valid existing ID', async () => {
      const targetId = '22222222-2222-4222-8222-222222222222';
      const response = await request(app).get(`/api/v1/examples/${targetId}`);

      expect(response.status).toBe(200);
      expect(response.body).toMatchObject({
        success: true,
        message: 'Example retrieved successfully',
        data: {
          id: targetId,
          name: 'Dependency Injection Example',
        },
      });
    });

    it('returns 404 Not Found for a valid UUID that does not exist', async () => {
      const missingId = '99999999-9999-4999-8999-999999999999';
      const response = await request(app).get(`/api/v1/examples/${missingId}`);

      expect(response.status).toBe(404);
      expect(response.body).toEqual({
        success: false,
        message: `Example with ID '${missingId}' was not found`,
        error: {
          code: 'NOT_FOUND',
        },
      });
    });

    it('returns 400 Bad Request for an invalid ID format', async () => {
      const response = await request(app).get('/api/v1/examples/not-a-valid-uuid');

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Validation failed');
      expect(response.body.error.code).toBe('VALIDATION_ERROR');
      expect(Array.isArray(response.body.error.details)).toBe(true);
    });
  });
});
