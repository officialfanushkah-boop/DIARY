
// SECTION 1: RECIPE INFORMATION

const recipes = {
    "Chicken and Rice":
        "Ingredients: Chicken, rice, onions, tomatoes, cooking oil and spices. Method: Season and cook the chicken thoroughly. Prepare rice separately and serve together.",

    "Vegetable Pasta":
        "Ingredients: Pasta, carrots, tomatoes, onions, bell peppers and cooking oil. Method: Boil pasta until tender. Cook vegetables in a pan, add pasta and mix.",

    "Fluffy Pancakes":
        "Ingredients: Flour, milk, egg, sugar and baking powder. Method: Mix ingredients into a smooth batter. Cook small portions in a lightly oiled pan until golden."
};


// SECTION 2: DISPLAY RECIPE DETAILS

function showRecipe(recipeName) {

    alert(
        recipeName + "\n\n" + recipes[recipeName]
    );

}


// SECTION 3: CONTACT INTERACTION

function sendMessage() {

    alert(
        "Thank you for visiting MILLO'S DIARRY! Happy Cooking!"
    );

}


// SECTION 4: WELCOME MESSAGE IN CONSOLE

console.log("Welcome to MILLO'S DIARRY!");

console.log("Explore recipes and enjoy cooking!");
