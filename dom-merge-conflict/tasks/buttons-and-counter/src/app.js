import { Header } from "./header.js";
import { Main } from "./main.js";

export function App() {
  const body = document.createElement("body");

  body.appendChild(Header());
  body.appendChild(Main());

  return body;
}
