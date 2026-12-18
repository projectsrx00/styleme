import React from "react";
import ReactDOM from "react-dom";
import { Provider } from "react-redux";
import { BrowserRouter, HashRouter } from "react-router-dom";
import store from "./redux/store";
import App from "./App";
import "./styles/global.css";

const USE_HASH_ROUTER = false;

const Router = USE_HASH_ROUTER ? HashRouter : BrowserRouter;

document.title = "StyleMe";

ReactDOM.render(
  <Provider store={store}>
    <Router>
      <App />
    </Router>
  </Provider>,
  document.getElementById("root")
);