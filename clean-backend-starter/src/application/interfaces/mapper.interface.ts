export interface IMapper<TSource, TDestination> {
  /**
   * Converts a value between representations.
   *
   * @param source - Data in its original form.
   * @returns The corresponding value in the destination format.
   */
  map(source: TSource): TDestination;
}
