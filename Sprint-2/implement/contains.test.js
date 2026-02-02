const contains = require("./contains.js");

/*
Implement a function called contains that checks an object contains a
particular property

E.g. contains({a: 1, b: 2}, 'a') // returns true
as the object contains a key of 'a'

E.g. contains({a: 1, b: 2}, 'c') // returns false
as the object doesn't contains a key of 'c'
*/

// Acceptance criteria:

// Given a contains function
// When passed an object and a property name
// Then it should return true if the object contains the property, false otherwise
test("given a object when passed a property name, it return true if the object contains the property, false otherwise", () => {
  const obj = { a: 1, b: 2 };
  const key = "a";
  expect(contains(obj, key)).toBe(true);
});

// Given an empty object
// When passed to contains
// Then it should return false
test("contains on empty object returns false", () => {
  const obj = {};
  const key = "a";
  expect(contains(obj, key)).toBe(false);
});

// Given an object with properties
// When passed to contains with an existing property name
// Then it should return true
test("given an object with properties when passed to contains with an existing property name, it return true", () => {
  const obj = { a: 1, b: 2 };
  const key = "a";
  expect(contains(obj, key)).toBe(true);
});

// Given an object with properties
// When passed to contains with a non-existent property name
// Then it should return false
test("given an object with properties when passed to contains with a non-existent property name, it return false", () => {
  const obj = { a: 1, b: 2 };
  const key = "c";
  expect(contains(obj, key)).toBe(false);
});

// Given invalid parameters like an array
// When passed to contains
// Then it should return false or throw an error
test("given an invalid parameters, it return false or throw and error", () => {
  expect(contains(null, "a")).toBe(false);
  expect(contains([1, 2, 3], "a")).toBe(false);
  expect(contains("not an object", "a")).toBe(false);
});
