````md id="v8k2mp"
# Chapter 04 - Talk is Cheap, Show Me the Code

---

## 1. Is JSX mandatory for React?

JSX is not mandatory for React.

We can build React apps without JSX using `React.createElement()`.

But JSX is preferred because it makes code easier to write and read.

JSX helps us write HTML-like code inside JavaScript and converts it into React elements.

---

## 2. Is ES6 mandatory for React?

ES6 is not mandatory, but it is highly recommended.

Modern React code uses ES6 features like:

- Arrow functions
- Classes
- let and const

ES6 makes React code cleaner and easier to maintain.

---

## 3. `{TitleComponent}` vs `<TitleComponent />` vs `<TitleComponent></TitleComponent>`

- `{TitleComponent}` → Used to include a JavaScript variable or expression inside JSX
- `<TitleComponent />` → Self-closing React component (no children)
- `<TitleComponent></TitleComponent>` → Used when the component has child elements

---

## 4. How to write comments in JSX?

JSX comments are written using curly braces and asterisks.

### Example:

```jsx
{
  /* This is a comment */
}
```
````

### Multi-line comment:

```jsx
{
  /*
  This is a
  multi-line comment
*/
}
```

---

## 5. What is React Fragment?

React Fragment is used to group multiple elements without adding extra nodes to the DOM.

### Two ways:

### Normal way:

```jsx
<React.Fragment>
  <Header />
  <Footer />
</React.Fragment>
```

### Short syntax:

```jsx
<>
  <Header />
  <Footer />
</>
```

The short form does not support the `key` attribute.

---

## 6. What is Reconciliation in React?

Reconciliation is the process of updating the UI in React.

React compares the new Virtual DOM with the previous one and updates only the changed parts in the Real DOM.

This process makes React fast and efficient.

---

## 7. What is React Fiber?

React Fiber is the updated reconciliation algorithm in React.

It improves performance by:

- Splitting rendering work into small chunks
- Pausing and resuming work
- Prioritizing important updates
- Making UI smoother and faster

---

## 8. Why do we need keys in React?

Keys are used to uniquely identify elements in a list.

They help React understand:

- Which item is added
- Which item is removed
- Which item is updated

Keys improve performance and avoid unnecessary re-renders.

---

## 9. Can we use index as keys in React?

Yes, but it is not recommended.

Using index as key can cause issues when:

- Order of items changes
- Items are added or deleted

It may lead to incorrect UI updates.

---

## 10. What are props in React?

- Props stands for **Properties**
- Props are used to pass data from one component to another
- Mainly used to pass data from **parent component to child component**
- Props make components **dynamic and reusable**
- Props are **read-only** (cannot be changed inside child component)

---

## Example

```jsx id="a1b2c3"
function App() {
  return (
    <div className="App">
      <Tool name="Chetan Nada" tool="Figma" />
    </div>
  );
}
```

---

## 11. What is Config Driven UI?

- Config Driven UI means the UI is built based on **data (configuration)** instead of hardcoding everything
- The UI is controlled using a **config file or JSON data**
- It helps make the application **dynamic and flexible**
- Changes in UI can be done by changing data, not code
- It saves development time and effort
- It is widely used in forms, dashboards, and applications with frequent changes

---

## 12. Difference between Virtual DOM and Real DOM

DOM stands for Document Object Model, which represents your application UI and whenever the changes are made in the application, this DOM gets updated and the user is able to visualize the changes. DOM is an interface that allows scripts to update the content, style, and structure of the document.

## Virtual DOM

- Virtual DOM is a lightweight copy of the real DOM
- It is like a blueprint of the actual UI
- We can make changes in Virtual DOM without affecting the real UI
- It cannot directly update the screen
- It is faster than Real DOM

---

## Reconciliation

- Reconciliation is the process of comparing Virtual DOM and Real DOM
- React checks what has changed
- Only the changed parts are updated in the Real DOM
- This improves performance

---

## Diffing Algorithm

- Diffing algorithm is used during reconciliation
- It finds the difference between old and new Virtual DOM
- Only updated elements are changed in the Real DOM

---

## Real DOM

- Real DOM is the actual structure of the web page
- It is represented as a tree of elements
- Each change updates the real web page
- If one element changes, sometimes the whole UI may re-render
- This makes it slower for large applications

---

## Real DOM vs Virtual DOM

| Real DOM                                                         | Virtual DOM                                               |
| ---------------------------------------------------------------- | --------------------------------------------------------- |
| DOM manipulation is very expensive                               | DOM manipulation is very easy                             |
| There is too much memory wastage                                 | No memory wastage                                         |
| It updates slow                                                  | It updates fast                                           |
| It can directly update HTML                                      | It can’t update HTML directly                             |
| Creates a new DOM if the element updates                         | Updates the JSX if the element updates                    |
| It allows us to directly target any specific node (HTML element) | It can produce about 200,000 Virtual DOM nodes per second |
| It represents the UI of your application                         | It is only a virtual representation of the DOM            |

## Key Difference

- Virtual DOM → Fast and efficient (used by React)
- Real DOM → Slow and directly updates the webpage

---

```

```
