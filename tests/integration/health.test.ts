import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../../src/app.js';
import { env } from '../../src/config/env.js';

describe('GET /health', () => {
  const app = createApp();

  it('returns 200 OK with valid liveness payload and no sensitive config', async () => {
    const response = await request(app).get('/health');

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/application\/json/);
    expect(response.headers['cache-control']).toContain('no-store');

    expect(response.body).toMatchObject({
      success: true,
      message: 'Service is healthy',
      data: {
        service: env.serviceName,
        status: 'UP',
      },
    });

    const { timestamp, uptime } = response.body.data as { timestamp: string; uptime: number };
    expect(typeof timestamp).toBe('string');
    expect(new Date(timestamp).toISOString()).toBe(timestamp);
    expect(typeof uptime).toBe('number');
    expect(uptime).toBeGreaterThanOrEqual(0);

    expect(response.body.data).not.toHaveProperty('port');
    expect(response.body.data).not.toHaveProperty('corsOrigins');
    expect(response.body.data).not.toHaveProperty('nodeEnv');
    expect(response.body.data).not.toHaveProperty('env');
  });

  it('returns 204 No Content for browser /favicon.ico requests without logging a 404', async () => {
    const response = await request(app).get('/favicon.ico');

    expect(response.status).toBe(204);
    expect(response.text).toBe('');
  });
});
