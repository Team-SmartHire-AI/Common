import { describe, expect, it } from 'vitest';
import type { Example } from '../../src/models/example.model.js';
import { InMemoryExampleRepository } from '../../src/repositories/implementations/in-memory-example.repository.js';

describe('InMemoryExampleRepository (via BaseInMemoryRepository)', () => {
  it('supports create, findAll, findById, update, and delete with defensive cloning', async () => {
    const repository = new InMemoryExampleRepository([]);
    const record: Example = {
      id: '44444444-4444-4444-8444-444444444444',
      name: 'Created Example',
      description: 'Added through base repository',
      createdAt: new Date('2026-03-01T00:00:00.000Z'),
    };

    const created = await repository.create(record);
    created.name = 'Mutated Outside';

    const fetched = await repository.findById(record.id);
    expect(fetched?.name).toBe('Created Example');

    const updated = await repository.update(record.id, { name: 'Updated Example' });
    expect(updated?.name).toBe('Updated Example');
    expect(await repository.update('missing-id', { name: 'Nope' })).toBeNull();

    const all = await repository.findAll();
    expect(all).toHaveLength(1);

    expect(await repository.delete(record.id)).toBe(true);
    expect(await repository.delete(record.id)).toBe(false);
    expect(await repository.findAll()).toEqual([]);
  });
});
