/**
 * Snapshot a JSON-serializable value to avoid accidental mutation.
 * SystemCommand and log entries should be plain data (no functions/Date/Map/etc).
 */
export function snapshotJson<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}