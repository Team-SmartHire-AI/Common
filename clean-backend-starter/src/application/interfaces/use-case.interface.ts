export interface IUseCase<TInput, TOutput> {
  /**
   * Runs the application operation.
   *
   * @param input - Data required by this use case.
   * @returns A promise that resolves to the operation's result.
   */
  execute(input: TInput): Promise<TOutput>;
}
