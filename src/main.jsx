import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App"; // 우리가 만든 라우터 파일

ReactDOM.createRoot(document.getElementById("app")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
