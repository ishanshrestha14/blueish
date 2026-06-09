import { createStore } from "./index.js";

const store = createStore({ count: 0, name: "Alice" });

const listener1 = (state: Immutable<{ count: number; name: string }>) => {
  console.log("Listener 1 saw:", state.count);
};

const listener2 = (state: Immutable<{ count: number; name: string }>) => {
  console.log("Listener 2 saw:", state.count);
};

// 1. Subscribe both listeners
const unsubscribe1 = store.subscribe(listener1);
const unsubscribe2 = store.subscribe(listener2);

// 2. Update state (Both should log)
store.setState({ count: 1 }); 
// Expected console: 
// "Listener 1 saw: 1"
// "Listener 2 saw: 1"

// 3. Unsubscribe listener 1
unsubscribe1();

// 4. Update state again (Only listener 2 should log)
store.setState({ count: 2 });
// Expected console:
// "Listener 2 saw: 2"