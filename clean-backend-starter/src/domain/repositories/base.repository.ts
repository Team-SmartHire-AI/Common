export interface IReadRepository<TEntity, TId = string> {
  find(): Promise<TEntity[] | null>;  
  findById(id: TId): Promise<TEntity | null>;
}

export interface ICreateRepository<TEntity> {
  create(entity: TEntity): Promise<TEntity>;
}

export interface IUpdateRepository<TEntity, TUpdate, TId = string> {
  update(id: TId, data: TUpdate): Promise<TEntity | null>;
}

export interface IDeleteRepository<TId = string> {
  delete(id: TId): Promise<boolean>;
}

export interface IBaseRepository<TEntity, TId = string>
  extends IReadRepository<TEntity, TId>, ICreateRepository<TEntity> {}