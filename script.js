import React from "react";
import ReactDOM from "react-dom/client";

// This is Sibling Structure
const parent = React.createElement(
  "div",
  { id: "parent" },
  React.createElement("div", { id: "child" }, [
    React.createElement("h1", { key: "heading1" }, "I am h1 1"),
    React.createElement("h1", { key: "heading2" }, "I am h1 2"),
  ]),
);

//This is Tree Structure in React
// const parent = React.createElement(
//   "div",
//   { id: "parent" },
//   React.createElement(
//     "div",
//     { id: "child" },
//     React.createElement("h1", {}, "I'm an H1 Tag"),
//   ),
// );

// const heading = React.createElement(
//   "h1",
//   { id: "heading", xyz: "abc" },
//   "Hello World From React 2",
// );

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(parent);
