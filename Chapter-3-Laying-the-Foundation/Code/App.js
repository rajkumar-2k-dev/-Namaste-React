import React from "react";
import ReactDOM from "react-dom/client";

//React Element : React.createElement --> ReactElement-Js Object --> HTMLElement

const header = React.createElement(
  "h1",
  {},
  "Tthis is React Element",
);

console.log(header); //Js Obeject

/* JSX is not HTML inside Javascript, it's like HTML or XML like syntax.
JSX(transpiled before it reaches the JS Engine) --> PARCEL --> Bable */

// create header element using JSX
// JSX => React.createElement --> ReactElement-Js Object --> HTMLElement (babel does all the conversion)
const heading = (
  <h1 className="heading">
    This is Creating React Element using JSX
  </h1>
);

console.log(heading); //Js Obeject

//React Component
//Class Component      : new way of writing component
//Functional Component : old way of writing component

const Title = () => {
  return <h1 id="title">This is Title</h1>;
};

const HeaderComponent = () => {
  return (
    <div>
      <Title />
      {console.log(10)}
      {/*we can use <Title></Title>*/}
      {/*we can use Title()*/}
      <h1>Namaste React Functional Component</h1>
    </div>
  );
};

// create root using createRoot
const root = ReactDOM.createRoot(
  document.getElementById("root"),
);
// passing react element inside root (replace the content inside root)
root.render(<HeaderComponent />);
