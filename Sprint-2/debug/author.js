// Predict and explain first...
//ANSWER:"for... of" dosn't work with objects, and the const author isn't a list.

// This program attempts to log out all the property values in the object.

// But it isn't working. Explain why first and then fix the problem
// ANSWER: In this case we want to show is the information about the author no?, so is neccesary to use key+value
const author = {
  firstName: "Zadie",
  lastName: "Smith",
  occupation: "writer",
  age: 40,
  alive: true,
};

for (const [key, value] of Object.entries(author)) {
  console.log(key, value);
}
