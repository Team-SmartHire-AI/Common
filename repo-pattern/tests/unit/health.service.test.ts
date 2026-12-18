import { describe, expect, it } from 'vitest';
import { HEALTH_STATUS_VALUES } from '../../src/constants/index.js';
import { HealthService } from '../../src/services/health.service.js';

describe('HealthService', () => {
  it('returns UP status with configured service name, ISO timestamp, and non-negative uptime', () => {
    const service = new HealthService('test-microservice');
    const result = service.getHealthStatus();

    expect(result.service).toBe('test-microservice');
    expect(result.status).toBe(HEALTH_STATUS_VALUES.UP);
    expect(typeof result.timestamp).toBe('string');
    expect(Number.isNaN(Date.parse(result.timestamp))).toBe(false);
    expect(new Date(result.timestamp).toISOString()).toBe(result.timestamp);
    expect(typeof result.uptime).toBe('number');
    expect(result.uptime).toBeGreaterThanOrEqual(0);
  });
});
