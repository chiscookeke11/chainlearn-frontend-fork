import { describe, expect, it } from "vitest";
import { getLruCacheValue, setLruCacheValue } from "./lru-cache";

describe("LRU cache helpers", () => {
  it("evicts the least recently used entry at the configured limit", () => {
    const cache = new Map<string, number>();
    setLruCacheValue(cache, "first", 1, 2);
    setLruCacheValue(cache, "second", 2, 2);
    expect(getLruCacheValue(cache, "first")).toBe(1);
    setLruCacheValue(cache, "third", 3, 2);

    expect(cache.has("first")).toBe(true);
    expect(cache.has("second")).toBe(false);
    expect(cache.has("third")).toBe(true);
  });

  it("refreshes recency when an existing key is read or updated", () => {
    const cache = new Map<string, number>([["a", 1], ["b", 2]]);
    expect(getLruCacheValue(cache, "a")).toBe(1);
    setLruCacheValue(cache, "c", 3, 2);
    expect(cache.has("a")).toBe(true);
    expect(cache.has("b")).toBe(false);
  });

  it("does not grow beyond the maximum size", () => {
    const cache = new Map<number, number>();
    for (let key = 0; key < 75; key += 1) {
      setLruCacheValue(cache, key, key, 50);
    }
    expect(cache.size).toBe(50);
    expect(cache.has(0)).toBe(false);
    expect(cache.has(24)).toBe(false);
    expect(cache.has(25)).toBe(true);
    expect(cache.has(74)).toBe(true);
  });

  it("rejects a non-positive maximum size", () => {
    expect(() => setLruCacheValue(new Map(), "key", "value", 0)).toThrow(
      RangeError
    );
  });
});
