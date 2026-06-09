type Immutable<T> = {
  readonly [K in keyof T]: T[K];
};

type Listener<T> = (state: Immutable<T>) => void;

export type Store<T> = {
  getState(): Immutable<T>;
  setState(partial: Partial<T>): void;
  setState(updater: (prevState: Immutable<T>) => Partial<T>): void;
  subscribe(listener: Listener<T>): () => void;
  reset(): void;
};

export function createStore<T>(initialState: T): Store<T> {
  const originalState = initialState;
  let currentState: T = initialState;

  const listeners = new Set<Listener<T>>();

  return {
    getState() {
      return currentState as Immutable<T>;
    },
    setState(update: Partial<T> | ((prevState: Immutable<T>) => Partial<T>)) {
      if (typeof update === "function") {
        currentState = {
          ...currentState,
          ...update(currentState as Immutable<T>),
        };
      } else {
        currentState = {
          ...currentState,
          ...update,
        };
      }

      // Notify all listeners
      listeners.forEach((listener) =>
        listener(currentState as Immutable<T>),
      );
    },
    reset() {
      currentState = originalState;

      Object.values(listeners).forEach((listener) =>
        listener(currentState as Immutable<T>),
      );
    },

    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}
