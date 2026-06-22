// Lapisan penyimpanan berbasis localStorage (pengganti "backend/endpoint").
//
// Tiap key punya satu store reaktif yang kompatibel dengan React
// `useSyncExternalStore`: nilai di-cache di memori supaya `getSnapshot`
// mengembalikan referensi stabil (tidak memicu render loop), dan perubahan
// disiarkan ke semua subscriber — termasuk sinkronisasi antar-tab via event
// `storage`.

export const STORAGE_KEYS = {
  prizes: "sr:prizes",
  missions: "sr:missions",
  user: "sr:user",
} as const;

type Listener = () => void;
type Updater<T> = T | ((prev: T) => T);

export interface LocalStore<T> {
  get: () => T;
  set: (next: Updater<T>) => void;
  getSnapshot: () => T;
  getServerSnapshot: () => T;
  subscribe: (listener: Listener) => () => void;
}

const isBrowser = typeof window !== "undefined";

export function createLocalStore<T>(key: string, initial: T): LocalStore<T> {
  let cache: T = initial;
  let hydrated = false;
  const listeners = new Set<Listener>();

  function hydrate() {
    if (hydrated || !isBrowser) return;
    hydrated = true;
    try {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) cache = JSON.parse(raw) as T;
    } catch {
      cache = initial;
    }
  }

  function emit() {
    for (const listener of listeners) listener();
  }

  const get = () => {
    hydrate();
    return cache;
  };

  const set = (next: Updater<T>) => {
    hydrate();
    const value =
      typeof next === "function" ? (next as (prev: T) => T)(cache) : next;
    cache = value;
    if (isBrowser) {
      try {
        window.localStorage.setItem(key, JSON.stringify(value));
      } catch {
        // storage penuh / dimatikan — abaikan, state in-memory tetap jalan
      }
    }
    emit();
  };

  const subscribe = (listener: Listener) => {
    listeners.add(listener);

    const onStorage = (event: StorageEvent) => {
      if (event.key !== key) return;
      try {
        cache = event.newValue ? (JSON.parse(event.newValue) as T) : initial;
      } catch {
        cache = initial;
      }
      emit();
    };
    if (isBrowser) window.addEventListener("storage", onStorage);

    return () => {
      listeners.delete(listener);
      if (isBrowser) window.removeEventListener("storage", onStorage);
    };
  };

  return {
    get,
    set,
    getSnapshot: get,
    // Saat SSR / hydration awal selalu pakai nilai initial agar konsisten.
    getServerSnapshot: () => initial,
    subscribe,
  };
}
