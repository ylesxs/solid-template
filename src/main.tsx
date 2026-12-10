import { render } from "@solidjs/web";
import { App } from "./App";
import "./styles.css";

const appRoot = document.getElementById("app");

if (!appRoot) {
  throw new Error('Missing the "#app" mount element.');
}

render(() => <App />, appRoot);
