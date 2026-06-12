import React from "react";
import ReactDOM from "react-dom/client";

const heading = React.createElement(
  "h1",
  { key: "a" },
  "Hello React !!!",
);

const heading1 = React.createElement(
  "h1",
  { key: "b" },
  "You're Amazing.",
);

const container = React.createElement("div", {}, [
  heading,
  heading1,
]);

const root = ReactDOM.createRoot(
  document.getElementById("root"),
);

root.render(container);
