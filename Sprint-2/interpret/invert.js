// Let's define how invert should work

// Given an object
// When invert is passed this object
// Then it should swap the keys and values in the object

// E.g. invert({x : 10, y : 20}), target output: {"10": "x", "20": "y"}

function invert(obj) {
  const invertedObj = {};

  for (const [key, value] of Object.entries(obj)) {
    invertedObj[value] = key; // ERROR: invertedObj.key = value;
  }

  return invertedObj;
}

// a) What is the current return value when invert is called with { a : 1 }
console.log(invert({ a: 1 }));
//ANSWER: {key:1}
// When we write .key, we're saying ‘the literal property called key’, it does not matter if there is a variable called key in the code.
// If we want to use the value of a variable as a key, we must use square brackets []:
//This does not invert anything, it just creates the ‘key’ property with the last value of the object. So we must write what we want to invert in the function.

// b) What is the current return value when invert is called with { a: 1, b: 2 }
//ANSWER: The ‘current return value’ isn`t correct, because .key is always the literal ‘key’.

// c) What is the target return value when invert is called with {a : 1, b: 2}
invert({ a: 1, b: 2 }); // { '1': 'a', '2': 'b' }

// c) What does Object.entries return? Why is it needed in this program?
//ANSWER: Object.entries(obj) converts an object into an array of [key, value] pairs and allows iteration over each pair

// d) Explain why the current return value is different from the target output
//ANSWER: .key always creates the literal property ‘key’ in the object

// e) Fix the implementation of invert (and write tests to prove it's fixed!). DONEEEEEE
