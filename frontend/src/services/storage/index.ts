import { LocalStorageDriver } from "./local";
import type { StorageDriver } from "./types";

export type { StorageDriver } from "./types";

export const storage: StorageDriver = new LocalStorageDriver();
