const fs = require("fs");

const input = fs.readFileSync("input.txt", "utf8");

const numbers = input.trim().split("\n").map(Number);

let frequency = 0;

for (const change of numbers) {
  frequency += change;
}

console.log(frequency);

// answer: 585
