/**
 * Interface representing a Cache with basic operations.
 * This interface defines the contract for cache implementations.
 */
export interface IInMemoryCache {
  /**
   * Retrieves a value from the cache by its key.
   * @param key - The key associated with the value to retrieve.
   * @returns A promise that resolves to the value if found, or `null` if the key does not exist or has expired.
   */
  get(key: string): Promise<string | null>;

  /**
   * It stores a value in the cache with a specified key and expiration time.
   * @param key - The key to associate with the value.
   * @param value - The value to store in the cache.
   * @param mode - The mode of the cache operation (currently unused).
   * @param duration - The duration in seconds for which the value should be cached.
   * @returns A promise that resolves when the value is successfully stored.
   */
  set(
    key: string,
    value: string,
    mode: string,
    duration: number,
  ): Promise<void>;

  /**
   * Clears all entries from the cache.
   * @returns A promise that resolves when the cache is cleared.
   */
  flushall(): Promise<void>;

  /**
   * Closes the cache connection or releases resources.
   * @returns A promise that resolves when the cache is successfully closed.
   */
  quit(): Promise<void>;

  /**
   * Registers an event listener for cache events.
   * @param event - The event name to listen for.
   * @param callback - A callback function that is invoked when the event occurs.
   */
  on(event: string, callback: (error?: any) => void): void;
}
