// Sample recipe data
const recipes = [
    {
        id: 1,
        title: "Classic Spaghetti Carbonara",
        ingredients: ["spaghetti", "eggs", "pancetta", "parmesan", "black pepper"],
        cookTime: "20 mins",
        difficulty: "Easy",
        image: "https://via.placeholder.com/300x200/6667ea/ffffff?text=Carbonara"
    },
    {
        id: 2,
        title: "Chicken Tikka Masala",
        ingredients: ["chicken", "yogurt", "tomatoes", "cream", "spices"],
        cookTime: "45 mins",
        difficulty: "Medium",
        image: "https://via.placeholder.com/300x200/764ba2/ffffff?text=Tikka+Masala"
    },
    {
        id: 3,
        title: "Chocolate Chip Cookies",
        ingredients: ["flour", "butter", "sugar", "chocolate chips", "eggs"],
        cookTime: "25 mins",
        difficulty: "Easy",
        image: "https://via.placeholder.com/300x200/e67e22/ffffff?text=Cookies"
    }
];

// DOM elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const recipeResults = document.getElementById('recipeResults');

// Search functionality
function searchRecipes(query) {
    if (!query.trim()) {
        displayAllRecipes();
        return;
    }

    const filteredRecipes = recipes.filter(recipe =>
        recipe.title.toLowerCase().includes(query.toLowerCase()) ||
        recipe.ingredients.some(ingredient =>
            ingredient.toLowerCase().includes(query.toLowerCase())
        )
    );

    displayRecipes(filteredRecipes);
}

// Display recipes
function displayRecipes(recipesToShow) {
    recipeResults.innerHTML = '';

    if (recipesToShow.length === 0) {
        recipeResults.innerHTML = '<p>No recipes found. Try a different search term.</p>';
        return;
    }

    recipesToShow.forEach(recipe => {
        const recipeCard = createRecipeCard(recipe);
        recipeResults.appendChild(recipeCard);
    });
}

function displayAllRecipes() {
    displayRecipes(recipes);
}

// Create recipe card element
function createRecipeCard(recipe) {
    const card = document.createElement('div');
    card.className = 'recipe-card';
    card.innerHTML = `
        <img src="${recipe.image}" alt="${recipe.title}">
        <div class="recipe-info">
            <h3>${recipe.title}</h3>
            <p class="cook-time">⏱️ ${recipe.cookTime}</p>
            <p class="difficulty">📊 ${recipe.difficulty}</p>
            <div class="ingredients">
                <strong>Ingredients:</strong> ${recipe.ingredients.join(', ')}
            </div>
        </div>
    `;
    return card;
}

// Event listeners
searchBtn.addEventListener('click', () => {
    searchRecipes(searchInput.value);
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchRecipes(searchInput.value);
    }
});

// Load all recipes on page load
document.addEventListener('DOMContentLoaded', () => {
    displayAllRecipes();
});