import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { store } from "./store.js";
import { Provider } from "react-redux";
import { Toaster } from "react-hot-toast";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>

      {/* 🔥 GLOBAL TOAST SYSTEM */}
      <Toaster
        position="top-center"
        reverseOrder={false}
        toastOptions={{
          duration: 2500,
          style: {
            background: "#fff",
            color: "#334155",
            borderRadius: "10px",
            padding: "10px 14px",
            fontSize: "14px",
          },
        }}
      />

      <App />
    </Provider>
  </React.StrictMode>
);