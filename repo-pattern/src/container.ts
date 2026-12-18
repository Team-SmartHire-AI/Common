import { env } from './config/env.js';
import { ExampleController } from './controllers/example.controller.js';
import { HealthController } from './controllers/health.controller.js';
import { InMemoryExampleRepository } from './repositories/implementations/in-memory-example.repository.js';
import type { IExampleRepository } from './repositories/interfaces/example.repository.interface.js';
import { ExampleService } from './services/example.service.js';
import { HealthService } from './services/health.service.js';
import type { IExampleService } from './services/interfaces/example.service.interface.js';
import type { IHealthService } from './services/interfaces/health.service.interface.js';

export interface AppContainer {
  healthService: IHealthService;
  healthController: HealthController;
  exampleRepository: IExampleRepository;
  exampleService: IExampleService;
  exampleController: ExampleController;
}

export interface ContainerOverrides {
  healthService?: IHealthService;
  exampleRepository?: IExampleRepository;
  exampleService?: IExampleService;
}

export function createContainer(overrides: ContainerOverrides = {}): AppContainer {
  const healthService = overrides.healthService ?? new HealthService(env.serviceName);
  const healthController = new HealthController(healthService);

  const exampleRepository = overrides.exampleRepository ?? new InMemoryExampleRepository();
  const exampleService = overrides.exampleService ?? new ExampleService(exampleRepository);
  const exampleController = new ExampleController(exampleService);

  return {
    healthService,
    healthController,
    exampleRepository,
    exampleService,
    exampleController,
  };
}
