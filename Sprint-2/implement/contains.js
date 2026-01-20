function contains(obj, key) {
  if (typeof obj !== "object" || obj === null) {
    return false;
  }
  for (const entry of Object.entries(obj)) {
    if (key === entry[0]) {
      return true;
    }
  }
  return false;
}

module.exports = contains;
