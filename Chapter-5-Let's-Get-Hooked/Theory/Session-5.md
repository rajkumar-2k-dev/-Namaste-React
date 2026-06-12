# Chapter 05 - Let's get Hooked!

---

## 1. Difference between Named Export, Default Export, and `* as export`

### 🔹 Named Export

- We can export multiple things from a single file
- We must use the **same name while importing**
- We use `{ }` while importing

### Example:

```js id="a1b2c3"
// MyComponent.js
export const MyComponent = () => {};
export const MyComponent2 = () => {};
```

```js id="d4e5f6"
// Importing
import { MyComponent, MyComponent2 } from "./MyComponent";
```

---

### 🔹 Default Export

- Only **one default export per file**
- We can use **any name while importing**
- No `{ }` needed

### Example:

```js id="g7h8i9"
// MyComponent.js
const MyComponent = () => {};
export default MyComponent;
```

```js id="j1k2l3"
// Importing
import MyComponent from "./MyComponent";
```

---

### 🔹 `* as export` (All import)

- Imports everything from a file as one object
- We access components using dot notation

### Example:

```js id="m4n5o6"
// MyComponent.js
export const MyComponent = () => {};
export const MyComponent2 = () => {};
```

```js id="p7q8r9"
// Importing everything
import * as MainComponents from "./MyComponent";

<MainComponents.MyComponent />
<MainComponents.MyComponent2 />
```

---

## 2. Importance of config.js file

- Acts as a centralized configuration module
- Stores environment-specific constants and application-level configurations
- Helps avoid hardcoding values across the application
- Improves maintainability and scalability

### Example:

```js
export const API_URL = "https://api.example.com";
export const APP_NAME = "MyApp";
```

---

## 3. What are React Hooks?

- Hooks are simple JavaScript functions introduced in React 16.8
- They allow us to use state and other React features in functional components
- Hooks help in reusing logic between components
- They make code cleaner and easier to manage

---

### Common React Hooks

- **useState** → To manage state
- **useEffect** → To handle side effects (API calls, timers)
- **useContext** → To use shared data across components
- **useReducer** → For complex state management
- **useCallback** → To prevent unnecessary re-renders
- **useMemo** → To optimize performance
- **useRef** → To access DOM elements directly
- **useLayoutEffect** → Runs after DOM updates
- **useDebugValue** → Used in React DevTools

---

## 4. Why do we need useState Hook?

- `useState` is used to manage local component state in functional components
- It returns a state variable and a setter function
- Triggers re-render when state updates
- When state changes, UI re-renders automatically

---

### Syntax:

```js id="u1v2w3"
const [state, setState] = useState(initialValue);
```

---

### Example:

```js id="x4y5z6"
import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}
```
