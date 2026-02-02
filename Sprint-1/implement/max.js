function findMax(array) {
  const numbersOnly = array.filter((item) => typeof item === "number");
  const max = Math.max(...numbersOnly);
  return max;
}

module.exports = findMax;
