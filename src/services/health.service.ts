export interface HealthStatus {
  service: string;
  status: 'UP';
  timestamp: string;
  uptime: number;
}

export class HealthService {
  constructor(private readonly serviceName: string) {}

  public getHealthStatus(): HealthStatus {
    return {
      service: this.serviceName,
      status: 'UP',
      timestamp: new Date().toISOString(),
      uptime: Math.floor(process.uptime()),
    };
  }
}
