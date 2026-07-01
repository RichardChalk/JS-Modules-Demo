// main.js
// Denna fil importerar funktioner från math.js

import { add, multiply } from "./math.js";

const result = document.querySelector("#result");

const sum = add(5, 3);
const product = multiply(5, 3);

result.innerHTML = `
  <p>5 + 3 = ${sum}</p>
  <p>5 * 3 = ${product}</p>
`;
