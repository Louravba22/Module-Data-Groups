// Predict and explain first...
//answer: ${address[0]} isn't an array is a object, so it will be undefined
//the objects uses keys, so should be console.log(`My house number is ${address.houseNumber}`);

// This code should log out the houseNumber from the address object
// but it isn't working...
// Fix anything that isn't working

const address = {
  houseNumber: 42,
  street: "Imaginary Road",
  city: "Manchester",
  country: "England",
  postcode: "XYZ 123",
};

console.log(`My house number is ${address.houseNumber}`);
