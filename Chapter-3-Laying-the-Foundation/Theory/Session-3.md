# Chapter 03 - Laying the Foundation

---

## 1. What is JSX?

- JSX stands for JavaScript XML
- It allows us to write HTML-like code inside JavaScript
- JSX makes it easier to create UI in React
- We do not need `createElement()` or `appendChild()` methods
- JSX converts HTML-like code into React elements
- These React elements are then rendered to the DOM

### Example using JSX

```js
const myElement = <h1>I Love JSX!</h1>;

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(myElement);
```

### Example without JSX

```js
const myElement = React.createElement("h1", {}, "I do not use JSX!");

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(myElement);
```

---

## 2. Superpowers of JSX

- We can write HTML and JavaScript together in one file
- Makes code easy to read and maintain
- Helps in debugging easily
- Allows dynamic values using `{}`

### Example

```js
function greeting(user) {
  return <h1>{user}, How are you!!!</h1>;
}
```

---

## 3. Role of type attribute in script tag

The type attribute specifies the type of the script. The type attribute identifies the content between the <script> and </script> tags. It has a Default value which is “text/javascript”.

type attribute can be of the following types:

text/javascript : It is the basic standard of writing javascript code inside the <script> tag.

Syntax

<script type="text/javascript"></script>

text/ecmascript : this value indicates that the script is following the EcmaScript standards.

module: This value tells the browser that the script is a module that can import or export other files or modules inside it.

text/babel : This value indicates that the script is a babel type and required bable to transpile it.

text/typescript: As the name suggest the script is written in TypeScript.

````

---

## 4. Difference between `{TitleComponent}`, `<TitleComponent />`, and `<TitleComponent></TitleComponent>`

### `{TitleComponent}`

- It is a JavaScript expression or variable
- Used to include JS expressions inside JSX

---

### `<TitleComponent />`

- It is a React component
- Used when the component has no children

---

### `<TitleComponent></TitleComponent>`

- Also a React component
- Used when the component has child elements

### Example

```js
<TitleComponent>
  <FirstChildComponent />
  <SecondChildComponent />
  <ThirdChildComponent />
</TitleComponent>
````

---
