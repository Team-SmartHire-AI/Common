import type { Example } from '../../models/example.model.js';
import type { IExampleRepository } from '../interfaces/example.repository.interface.js';

const SEED_EXAMPLES: readonly Example[] = [
  {
    id: '11111111-1111-4111-8111-111111111111',
    name: 'Repository Pattern Example',
    description: 'Demonstrates decoupling business logic from data access via an interface.',
    createdAt: new Date('2026-01-01T00:00:00.000Z'),
  },
  {
    id: '22222222-2222-4222-8222-222222222222',
    name: 'Dependency Injection Example',
    description: 'Shows constructor-based dependency injection wired in the composition root.',
    createdAt: new Date('2026-01-02T00:00:00.000Z'),
  },
  {
    id: '33333333-3333-4333-8333-333333333333',
    name: 'Database Independence Example',
    description:
      'In-memory store that can be swapped for PostgreSQL or MongoDB without touching services.',
    createdAt: new Date('2026-01-03T00:00:00.000Z'),
  },
];

function cloneExample(example: Example): Example {
  return {
    ...example,
    createdAt: new Date(example.createdAt.getTime()),
  };
}

export class InMemoryExampleRepository implements IExampleRepository {
  private readonly examples: Example[];

  constructor(initialData: readonly Example[] = SEED_EXAMPLES) {
    this.examples = initialData.map(cloneExample);
  }

  public async findAll(): Promise<Example[]> {
    return this.examples.map(cloneExample);
  }

  public async findById(id: string): Promise<Example | null> {
    const found = this.examples.find((item) => item.id === id);
    return found ? cloneExample(found) : null;
  }
}
