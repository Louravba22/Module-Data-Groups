// In the prep, we implemented a function to parse query strings.
// Unfortunately, it contains several bugs!
// Below is one test case for an edge case the implementation doesn't handle well.
// Fix the implementation for this test, and try to think of as many other edge cases as possible - write tests and fix those too.

//ANSWER: We are saying that everything before the first = is the key and everything after it is the value,but since there is more than one =, split(‘=’) separates it into more parts and we only keep the first one,leaving y+1 out.

const parseQueryString = require("./querystring.js");

test("parses querystring values containing =", () => {
  expect(parseQueryString("equation=x=y+1")).toEqual({
    equation: "x=y+1",
  });
});

test("parses a simple key=value querystring", () => {
  expect(parseQueryString("a=1")).toEqual({
    a: "1",
  });
});

test("parses key=value pairs where values contain = and multiple pairs", () => {
  expect(parseQueryString("token=abc=123==&user=ana")).toEqual({
    token: "abc=123==",
    user: "ana"
  });
});
