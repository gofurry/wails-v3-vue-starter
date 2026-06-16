import type { StorageDriver } from "./types";

export class LocalStorageDriver implements StorageDriver {
  get<T>(key: string): T | null {
    const raw = window.localStorage.getItem(key);

    if (raw === null) {
      return null;
    }

    try {
      return JSON.parse(raw) as T;
    } catch {
      return raw as T;
    }
  }

  set<T>(key: string, value: T) {
    window.localStorage.setItem(key, JSON.stringify(value));
  }

  remove(key: string) {
    window.localStorage.removeItem(key);
  }

  clear() {
    window.localStorage.clear();
  }
}
