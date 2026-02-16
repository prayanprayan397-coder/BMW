const recipes = [
  {
    id: 1,
    title: "Garlic Butter Pasta",
    time: 20,
    difficulty: "easy",
    description: "Simple pasta tossed in garlic butter sauce with herbs and parmesan.",
    category: "pasta"
  },
  {
    id: 2,
    title: "Chicken Caesar Salad",
    time: 25,
    difficulty: "easy",
    description: "Crisp romaine lettuce with grilled chicken, croutons, and Caesar dressing.",
    category: "salad"
  },
  {
    id: 3,
    title: "Beef Stir Fry",
    time: 35,
    difficulty: "medium",
    description: "Tender beef strips stir-fried with vegetables in a savory soy sauce.",
    category: "stir-fry"
  },
  {
    id: 4,
    title: "Vegetable Curry",
    time: 45,
    difficulty: "medium",
    description: "Aromatic mixed vegetable curry simmered in a spiced coconut sauce.",
    category: "curry"
  },
  {
    id: 5,
    title: "Classic Lasagna",
    time: 90,
    difficulty: "hard",
    description: "Layered pasta with rich meat sauce, béchamel, and melted cheese.",
    category: "pasta"
  },
  {
    id: 6,
    title: "Beef Wellington",
    time: 120,
    difficulty: "hard",
    description: "Tender beef fillet wrapped in puff pastry with mushroom duxelles.",
    category: "main course"
  },
  {
    id: 7,
    title: "Avocado Toast",
    time: 10,
    difficulty: "easy",
    description: "Toasted bread topped with smashed avocado, chili flakes, and lemon.",
    category: "breakfast"
  },
  {
    id: 8,
    title: "Shrimp Risotto",
    time: 60,
    difficulty: "medium",
    description: "Creamy risotto cooked slowly with shrimp, garlic, and white wine.",
    category: "rice"
  }
];
const recipeContainer = document.querySelector("#recipe-container");
const createRecipeCard = (recipe) => {
  return `
    <div class="recipe-card" data-id="${recipe.id}">
      <h3>${recipe.title}</h3>
      <div class="recipe-meta">
        <span>⏱️ ${recipe.time} min</span>
        <span class="difficulty ${recipe.difficulty}">
          ${recipe.difficulty}
        </span>
      </div>
      <p>${recipe.description}</p>
    </div>
  `;
};

const renderRecipes = (recipesArray) => {
  const recipesHTML = recipesArray
    .map(recipe => createRecipeCard(recipe))
    .join('');

  recipeContainer.innerHTML = recipesHTML;
};
renderRecipes(recipes);