type Immutable<T> = {
  readonly [K in keyof T]: T[K];
};

type Listener<T> = (state: Immutable<T>) => void;

export type Store<T> = {
  getState(): Immutable<T>;
  setState(partial: Partial<T>): void;
  setState(updater: (prevState: Immutable<T>) => Partial<T>): void;
  subscribe(listener: Listener<T>): () => void;
};

export function createStore<T>(initialState: T): Store<T> {
  let currentState: T = initialState;
  let listenerId = 0;
  const listeners: Record<string, Listener<T>> = {};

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
      Object.values(listeners).forEach((listener) =>
        listener(currentState as Immutable<T>),
      );
    },

    subscribe(listener) {
      const id = String(++listenerId);
      // 1. Add the listener to your `listeners` Record using the id
      listeners[id] = listener;
      // 2. Return a cleanup function that deletes that id from `listeners`
      return () => {
        delete listeners[id];
      };
    },
  };
}
