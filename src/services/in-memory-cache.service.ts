import type { IInMemoryCache } from "../types/IInMemoryCache";

/**
 * In-memory implementation of the Cache interface.
 * This class stores cached data in a Map and supports basic cache operations.
 */
export class InMemoryCache implements IInMemoryCache {
  private cache: Map<string, { value: string; expiresAt: number }> = new Map();

  async get(key: string): Promise<string | null> {
    const entry = this.cache.get(key);
    if (entry && entry.expiresAt > Date.now()) {
      return entry.value;
    }
    this.cache.delete(key);
    return null;
  }

  async set(
    key: string,
    value: string,
    mode: string,
    duration: number,
  ): Promise<void> {
    const expiresAt = Date.now() + duration * 1000;
    this.cache.set(key, { value, expiresAt });
  }

  async flushall(): Promise<void> {
    this.cache.clear();
  }

  async quit(): Promise<void> {
    // No action needed for in-memory cache
  }

  on(event: string, callback: (error?: any) => void): void {}
}
