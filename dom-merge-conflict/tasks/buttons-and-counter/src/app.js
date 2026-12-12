import { Header } from "./header.js";
import { Main } from "./main.js";

//decrements the number in a node's text
function decrement(node) {
  let current = node.textContent;
  node.textContent = Number(current) - 1;
}

export function App() {
  const body = document.createElement("body");

  body.appendChild(Header());
  body.appendChild(Main());

  return body;
}
