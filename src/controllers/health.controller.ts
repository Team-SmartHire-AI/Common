import type { Request, Response } from 'express';
import type { HealthService } from '../services/health.service.js';
import { sendSuccess } from '../utils/api-response.js';

export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  public readonly getHealth = (_req: Request, res: Response): void => {
    const healthStatus = this.healthService.getHealthStatus();

    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');

    sendSuccess(res, 200, 'Service is healthy', healthStatus);
  };
}
