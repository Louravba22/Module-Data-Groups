// Predict and explain first...
//ANSWER: ${recipe} Is trying to convert the entire object to a string, so if we wanto to show the list of the ingredientes we should to use for...of to loop the array
// This program should log out the title, how many it serves and the ingredients.
// Each ingredient should be logged on a new line
// How can you fix it?

const recipe = {
  title: "bruschetta",
  serves: 2,
  ingredients: ["olive oil", "tomatoes", "salt", "pepper"],
};

console.log(`${recipe.title} serves ${recipe.serves}
  ingredients:`);
for (const ingredient of recipe.ingredients) {
  console.log(ingredient);
}
