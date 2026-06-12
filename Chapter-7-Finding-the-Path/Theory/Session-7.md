# Chapter 07 - Finding the Path

---

## 1. Ways to add images in React App

### 1. Using URL (CDN / external image)

We can directly use image URL from internet.

```jsx id="a1b2c3"
<img src="https://reactjs.org/logo-og.png" alt="React Image" />
```

---

### 2. Import image inside component

We can import image file directly in React.

```jsx id="d4e5f6"
import reactLogo from "./reactLogo.png";

export default function App() {
  return <img src={reactLogo} alt="react logo" />;
}
```

---

### 3. Using assets folder (recommended structure)

We store images inside a folder like `assets/images`.

```jsx id="g7h8i9"
import reactLogo from "../../assets/images/reactLogo.png";

export default function App() {
  return <img src={reactLogo} alt="react logo" />;
}
```

---

## 2. What happens if we do `console.log(useState())`?

- `useState()` returns an array with 2 values
- First value → state (initially undefined if not set)
- Second value → function to update state

### Example output:

```js id="j1k2l3"
[undefined, function]
```

---

## 3. How does useEffect behave without dependency array?

### Case 1: No dependency array

- When the dependency array is not included in the arguments of useEffect() hook, the callback function will be executed every time the component is rendered and re-rendered.

```js id="m4n5o6"
useEffect(() => {
  console.log("Runs on every render");
});
```

---

### Case 2: Empty dependency array `[]`

- When the dependency array is empty in the arguments of useEffect() hook, the callback function will be executed only one time during the initial render of the component.

```js id="p7q8r9"
useEffect(() => {
  console.log("Runs only once");
}, []);
```

---

### Case 3: With dependency `[value]`

When the dependency array contains a condition, the callback function will be executed one time during the initial render of the component and also rerender if there is a change in the condition

```js id="s1t2u3"
useEffect(() => {
  console.log("Runs when value changes");
}, [value]);
```

---

## 4. What is SPA?

- SPA stands for Single Page Application
- Only one HTML page is loaded
- Content updates dynamically without full page reload
- Faster and smoother user experience

---

## 5. Client Side Routing vs Server Side Routing

### Server Side Routing (SSR)

- Every route change sends request to server
- Server returns new page
- Full page reload happens

---

### Client Side Routing (CSR)

- Initial page loads once from server
- Route changes handled in browser
- No full page reload
- Faster navigation

```

```
