/**
 * Read a cache entry and mark it as recently used.
 * Map insertion order is used as the LRU order (oldest first).
 */
export function getLruCacheValue<K, V>(
  cache: Map<K, V>,
  key: K
): V | undefined {
  if (!cache.has(key)) return undefined;
  const value = cache.get(key) as V;
  cache.delete(key);
  cache.set(key, value);
  return value;
}

/** Insert an entry and evict least-recently-used entries above maxSize. */
export function setLruCacheValue<K, V>(
  cache: Map<K, V>,
  key: K,
  value: V,
  maxSize = 50
): void {
  if (!Number.isInteger(maxSize) || maxSize < 1) {
    throw new RangeError("maxSize must be a positive integer");
  }
  cache.delete(key);
  cache.set(key, value);
  while (cache.size > maxSize) {
    const oldestKey = cache.keys().next().value as K | undefined;
    if (oldestKey === undefined) break;
    cache.delete(oldestKey);
  }
}
