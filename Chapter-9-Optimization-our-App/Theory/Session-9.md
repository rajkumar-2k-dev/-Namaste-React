# React -- Custom Hooks, Code Splitting and Suspense

## 1. Custom Hook

A Custom Hook is just like a normal JavaScript function.

-   It takes input (optional).
-   It creates reusable logic using built-in React Hooks like `useState`
    and `useEffect`.
-   It produces a result.
-   We can use that result in different components.

### Why do we use Custom Hooks?

To reuse the same logic in multiple components instead of writing the
same code again and again.

------------------------------------------------------------------------

## 2. Chunking, Code Splitting, Dynamic Import and Lazy Loading

Initially, when our React application contains many components, loading
the entire JavaScript bundle can increase the initial loading time.

To improve performance, we use **Code Splitting**. It divides the
application into smaller chunks instead of loading everything at once.

We can implement this using `React.lazy()` and `Suspense`. With dynamic
import, the required component is loaded when needed.

This reduces the initial bundle size and improves the initial loading
performance.

### Simple meaning of each term

-   **Bundling:** Combining application files and dependencies into
    bundles.
-   **Chunking:** Dividing the output into smaller files called chunks.
-   **Code Splitting:** Splitting application code into separate bundles
    or chunks.
-   **Dynamic Import:** Loading a JavaScript module dynamically using
    `import()`.
-   **Lazy Loading:** Loading a component or module only when it is
    needed.

------------------------------------------------------------------------

## 3. Suspense

We use `Suspense` with `React.lazy()` because the lazy-loaded component
takes some time to load.

During that time, `Suspense` displays fallback content such as a loading
message or spinner.

Once the component is loaded, React automatically displays the actual
component.

### Example

``` jsx
import { lazy, Suspense } from "react";

const FundTransfer = lazy(() => import("./FundTransfer"));

function App() {

    return (
        <div>
            <h1>Banking Application</h1>

            <Suspense fallback={<h2>Loading Fund Transfer...</h2>}>

                <FundTransfer />

            </Suspense>
        </div>
    );
}

export default App;
```

### How it works

1.  `lazy()` tells React to load the component when it is first
    rendered.
2.  `import()` dynamically loads the component.
3.  The bundler creates a separate chunk for the component.
4.  `Suspense` displays the fallback content while the component is
    loading.
5.  Once loaded, React displays the actual `FundTransfer` component.

### Easy way to remember

-   `lazy()` → Loads the component when required.
-   `Suspense` → Handles the loading UI while the component is loading.
-   `fallback` → The temporary content shown to the user.
