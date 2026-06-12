# Chapter 01 - Inception

---

## 1. What is Emmet?

Emmet is a tool that helps developers write HTML and CSS code faster using shortcuts.

Instead of writing full HTML tags manually, we can use short forms.

### Example

```html
ul>li*3
```

Emmet automatically creates:

```html
<ul>
  <li></li>
  <li></li>
  <li></li>
</ul>
```

### Benefits

- Saves time
- Reduces typing
- Improves productivity

---

## 2. Difference Between Library and Framework

A Library is a collection of reusable functions or tools where the developer has full control over the application flow. We call the library whenever needed.

A Framework provides a complete structure for application development and controls the overall flow of the application. Developers need to follow the framework’s rules and architecture.

### Example

- React is a Library
- Angular is a Framework

### Key Difference

- In a library, we control the code.
- In a framework, the framework controls the flow.

---

## 3. What is CDN? Why do we use it?

CDN stands for **Content Delivery Network**.

It is a network of servers that delivers files like:

- React
- Images
- Videos
- CSS
- JavaScript

from the nearest server to the user.

### Why do we use CDN?

- Faster loading
- Better performance
- Reduces server load
- Improves website speed

### Example

React CDN link:

```html
<script src="https://unpkg.com/react@18/umd/react.development.js"></script>
```

---

## 4. Why is React known as React?

React is called “React” because it reacts quickly to changes in data.

When data changes:

- React updates only the required part of the UI
- It makes applications fast and efficient

### Example

If a user clicks a button, React updates only that component instead of reloading the whole page.

---

## 5. What is `crossorigin` in script tag?

`crossorigin` is an attribute used in `<script>` tags for handling requests from another domain.

It helps:

- Improve security
- Handle CORS (Cross-Origin Resource Sharing)
- Share error details properly

### Example

```html
<script
  crossorigin
  src="https://unpkg.com/react@18/umd/react.development.js"></script>
```

### Simple Meaning

It allows the browser to safely load files from another website/server.

---

## 6. Difference Between React and ReactDOM

| React                                          | ReactDOM                                                        |
| ---------------------------------------------- | --------------------------------------------------------------- |
| React is a JavaScript library for building UI. | ReactDOM is used to render React components to the browser DOM. |
| Handles components and logic.                  | Handles displaying UI in the webpage.                           |
| Works independently of browser.                | Works with browser DOM.                                         |

React is a JavaScript library used for building user interfaces using components.

ReactDOM is a package that acts as a bridge between React and the browser DOM. It is responsible for rendering React components into the web page.

### Example

React handles component creation and state management.  
ReactDOM updates and renders UI inside the browser.

```js
import React from "react";
import ReactDOM from "react-dom/client";
```

### Simple Difference

- `React` → UI Logic
- `ReactDOM` → Rendering UI to Browser

---

## 7. What is `async` and `defer`?

`async` and `defer` are attributes used in `<script>` tags to load JavaScript files efficiently.

---

### Async

- Script downloads parallel to HTML parsing.
- Executes immediately after download.
- Execution order is not guaranteed.
- Best for independent scripts like ads or analytics.

#### Example

```html
<script async src="app.js"></script>
```

#### Use

Best for independent scripts like ads or analytics.

---

### Defer

- Script downloads parallel to HTML parsing.
- Executes only after complete HTML parsing.
- Maintains execution order.
- Mostly used for application scripts.

#### Example

```html
<script defer src="app.js"></script>
```

#### Use

Best for React projects and main JavaScript files.

---

### Simple Difference

- **async** executes immediately.
- **defer** waits until HTML loading completes.

---

## 8. Why do we use `type="module"` in script tag?

In modern JavaScript applications, we use:

```html
<script type="module" src="main.js"></script>
```

instead of normal script tags because modules provide better code organization, performance, and maintainability.

---

## Advantages of `type="module"`

### 1. Supports Import and Export

Modules allow us to split code into multiple files using `import` and `export`.

#### Example

```js
// math.js
export const add = (a, b) => a + b;
```

```js
// main.js
import { add } from "./math.js";
```

This improves code reusability and project structure.

---

### 2. Automatically Enables Strict Mode

With modules, JavaScript automatically runs in strict mode.

No need to write:

```js
"use strict";
```

#### Benefits

- Better performance
- Detects coding mistakes early
- Prevents unsafe JavaScript practices

---

### 3. Executes After HTML Parsing

Module scripts are deferred by default.

This means JavaScript executes only after the HTML document is parsed completely.

#### Benefit

DOM elements can be accessed safely without using:

```js
DOMContentLoaded;
```

---

### 4. Prevents Global Scope Pollution

Variables declared inside modules are scoped to that module only.

They do not become global variables automatically.

#### Benefit

- Safer applications
- Avoids variable conflicts

---

### 5. Supports Top-Level Await

Modules support top-level `await`.

#### Example

```js
const data = await fetch("api/data");
```

This simplifies asynchronous code.

---

### 6. Improves Performance

Module scripts are downloaded asynchronously by default.

#### Benefits

- Faster page loading
- Non-blocking script execution
- Better user experience

---

## What is `nomodule`?

```html
<script defer nomodule src="legacy.js"></script>
```

`nomodule` is used as a fallback for older browsers that do not support JavaScript modules.

Modern browsers ignore this script.

---

## Short Interview-Friendly Conclusion

- **Emmet** → Shortcut tool for HTML/CSS.
- **Library** → Gives functions, developer controls flow.
- **Framework** → Gives complete structure, controls flow.
- **CDN** → Fast delivery of files from nearest server.
- **React** → Reacts quickly to UI changes.
- **crossorigin** → Safely loads resources from another domain.
- **ReactDOM** → Connects React with browser DOM.
- **async/defer** → Improve JavaScript loading performance.
- **`type="module"`** → is used in modern JavaScript applications because it supports import/export functionality, automatically enables strict mode, prevents global scope pollution, allows top-level await, and improves application performance by loading scripts asynchronously.
