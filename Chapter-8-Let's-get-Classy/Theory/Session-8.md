# Chapter 08 - Let's get Classy (Easy Interview Notes)

---

## 1. Nested Routes in React Router

- Nested routes mean **routes inside routes**
- We define them using `children` in `createBrowserRouter`

### Example:

```js
const router = createBrowserRouter([
  {
    path: "/",
    element: <Parent />,
    errorElement: <Error />,
    children: [
      {
        path: "path",
        element: <Child />,
        children: [
          {
            path: "child",
            element: <SubChild />,
          },
        ],
      },
    ],
  },
]);
```

---

## 2. createHashRouter vs createMemoryRouter

### createHashRouter

- Uses `#` in URL (hash routing)
- Used when server setup is not possible
- Works same as browser router

### createMemoryRouter

- Stores routing in memory (not URL)
- Used for testing and tools like Storybook
- Does not change browser URL

---

## 3. React Class Component Lifecycle Order

### Execution order:

```txt
constructor()
render()
componentDidMount()
componentDidUpdate()
componentWillUnmount()
```

## React Lifecycle Methods Diagram

Interactive reference:

https://projects.wojtekmaj.pl/react-lifecycle-methods-diagram/

## 4. Why do we use componentDidMount?

- Runs after component is added to DOM
- Best place for API calls
- Runs only once after first render

### Simple meaning:

“Component is ready, now do side effects like API call”

---

## 5. Why do we use componentWillUnmount?

- Runs when component is removed from screen
- Used for cleanup

### Example:

- Stop timers
- Remove event listeners

```js
componentWillUnmount() {
  clearInterval(this.timer);
}
```

### Simple meaning:

“Before leaving page, clean everything to avoid memory leaks”

---

## 6. Why use super(props) in constructor?

- Used to call parent class constructor (React.Component)
- Allows access to `this.props`

### Without super(props):

- `this.props` is undefined

### With super(props):

- Props are available inside constructor

---

## 7. Why useEffect cannot be async?

- `useEffect` callback must return:
  - nothing OR
  - cleanup function

### Problem with async:

- async function returns a **Promise**
- React cannot use Promise as cleanup function

### Correct way:

```js
useEffect(() => {
  async function fetchData() {
    const data = await fetch("api");
  }

  fetchData();
}, []);
```
