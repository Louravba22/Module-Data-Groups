function tally(arr) {
  if (!Array.isArray(arr)) {
    throw new Error("Input must be an array");
  }
  const result = {};

  for (const item of arr) {
    if (item in result) {
      result[item] += 1;
    } else {
      result[item] = 1;
    }
  }
  return result;
}

module.exports = tally;
