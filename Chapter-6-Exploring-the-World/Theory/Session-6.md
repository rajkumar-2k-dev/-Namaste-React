# Chapter 06 - Exploring the World

---

## 1. What is Microservice?

- Microservice is an architecture where an application is divided into small independent services
- Each service handles a specific function (like user, payment, database, UI, etc.)
- These services communicate using APIs
- Each service can be developed, deployed, and scaled independently

### Benefits:

- Easy scaling
- Faster development
- Independent deployment
- Better maintainability
- Reusable services

---

## 2. What is Monolith Architecture?

- Monolith architecture is a single large application
- All features (UI, backend, database) are in one codebase
- Everything is tightly connected
- Any change requires rebuilding and redeploying the whole application

### Simple understanding:

- One big application = Monolith
- Everything inside one box

---

## 3. Monolith vs Microservices

### Monolith:

- Single codebase
- Everything is tightly coupled
- Scaling the whole app is required
- Slower updates and deployment
- Hard to maintain as app grows

### Microservices:

- Multiple small services
- Loosely coupled
- Each service scales independently
- Faster development and deployment
- Easy to maintain and update

---

## 4. Why do we need useEffect Hook?

- useEffect is used to handle **side effects** in React
- Side effects include:
  - API calls
  - DOM updates
  - Timers
  - Subscriptions

### Syntax:

```js id="a1b2c3"
useEffect(() => {
  // side effect code
}, []);
```

### Behavior:

- Empty dependency `[]` → runs only once after initial render
- No dependency → runs after every render (component re-render)
- With dependency `[value]` → runs on initial render and again whenever the dependency value changes (re-render triggers)

---

## 5. What is Optional Chaining?

- Optional chaining (`?.`) is used to safely access object properties
- It prevents errors if a value is `null` or `undefined`
- Instead of crashing, it returns `undefined`

### Example:

```js id="d4e5f6"
const user = {};

console.log(user?.name);
```

### Benefit:

- Prevents application crash
- Safe way to access nested data

---

## 6. What is Shimmer UI?

- Shimmer UI is a loading animation UI
- It shows a skeleton layout before actual data loads
- Improves user experience

### Simple understanding:

Instead of showing a loader spinner, we show a **fake UI structure**

---

## 7. JavaScript Expression vs Statement

### Expression:

- Returns a value
- Can be used inside JSX

```js id="g7h8i9"
2 + 2;
"hello".toUpperCase();
```

### Statement:

- Does not return a value
- Used for logic

```js id="j1k2l3"
let x;
if (true) {
}
```

---

## 8. What is Conditional Rendering?

- Rendering UI based on conditions
- Same as if-else logic in JavaScript

### Example:

```jsx id="m4n5o6"
{
  isLoggedIn ? <User /> : <Guest />;
}
```

### Other ways:

```jsx id="p7q8r9"
// Using &&
{
  isLoggedIn && <LogoutButton />;
}
```

---

## 9. What is CORS?

- CORS stands for Cross-Origin Resource Sharing
- It allows a server to control which domains can access its resources
- It is a browser security feature

### Simple understanding:

- Prevents unauthorized websites from accessing APIs

---

## 10. What is async and await?

- `async` is used to write asynchronous code
- `await` is used to wait for a promise to complete
- Makes code easier to read like synchronous code

### Example:

```js id="s1t2u3"
async function getData() {
  const data = await fetch("API_URL");
  const json = await data.json();
  console.log(json);
}
```

---

## 11. Why use `await data.json()`?

- API response is not directly JSON
- `data.json()` converts response into JSON format
- It returns a promise, so we use `await`

### Understanding:

- Fetch → raw response
- `.json()` → readable data

---

```

```
