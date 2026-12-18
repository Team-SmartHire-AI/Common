export interface IReadRepository<TEntity, TId = string> {
  /**
   * Lists the entities held by the repository.
   *
   * @returns A promise that resolves to the entity list or null.
   */
  find(): Promise<TEntity[] | null>;  
  /**
   * Looks up a single entity.
   *
   * @param id - Identifier to match.
   * @returns A promise that resolves to the matching entity or null if absent.
   */
  findById(id: TId): Promise<TEntity | null>;
}

export interface ICreateRepository<TEntity> {
  /**
   * Stores a new entity.
   *
   * @param entity - Entity to persist.
   * @returns A promise that resolves to the saved entity.
   */
  create(entity: TEntity): Promise<TEntity>;
}

export interface IUpdateRepository<TEntity, TUpdate, TId = string> {
  /**
   * Applies changes to an existing entity.
   *
   * @param id - Identifier of the entity to update.
   * @param data - Changes to apply.
   * @returns A promise that resolves to the updated entity or null if absent.
   */
  update(id: TId, data: TUpdate): Promise<TEntity | null>;
}

export interface IDeleteRepository<TId = string> {
  /**
   * Removes an entity by its identifier.
   *
   * @param id - Identifier of the entity to remove.
   * @returns A promise that resolves to true if an entity was removed.
   */
  delete(id: TId): Promise<boolean>;
}

export interface IBaseRepository<TEntity, TId = string>
  extends IReadRepository<TEntity, TId>, ICreateRepository<TEntity> {}