import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App"; // ✅ Default import
// do not import index.css if it doesn’t exist

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
