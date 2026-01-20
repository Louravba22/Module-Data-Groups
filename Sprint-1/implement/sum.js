function sum(array) {
  const numbersOnly = array.filter((item) => typeof item === "number");
  const total = numbersOnly.reduce((acc, current) => acc + current, 0);

  return total;
}

module.exports = sum;
