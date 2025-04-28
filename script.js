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
    },
    {
        id: 4,
        title: "Greek Salad",
        ingredients: ["tomatoes", "cucumber", "olives", "feta cheese", "olive oil"],
        cookTime: "10 mins",
        difficulty: "Easy",
        image: "https://via.placeholder.com/300x200/27ae60/ffffff?text=Greek+Salad"
    },
    {
        id: 5,
        title: "Beef Stir Fry",
        ingredients: ["beef", "bell peppers", "onions", "soy sauce", "garlic"],
        cookTime: "15 mins",
        difficulty: "Easy",
        image: "https://via.placeholder.com/300x200/e74c3c/ffffff?text=Stir+Fry"
    },
    {
        id: 6,
        title: "Mushroom Risotto",
        ingredients: ["arborio rice", "mushrooms", "vegetable broth", "white wine", "parmesan"],
        cookTime: "30 mins",
        difficulty: "Medium",
        image: "https://via.placeholder.com/300x200/8e44ad/ffffff?text=Risotto"
    }
];

// DOM elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const recipeResults = document.getElementById('recipeResults');
const allTab = document.getElementById('allTab');
const favoritesTab = document.getElementById('favoritesTab');
const difficultyFilter = document.getElementById('difficultyFilter');

// Favorites management
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
let currentView = 'all';

// Search functionality
function searchRecipes(query) {
    const recipesToSearch = currentView === 'favorites'
        ? recipes.filter(recipe => favorites.includes(recipe.id))
        : recipes;

    let filteredRecipes = recipesToSearch;

    // Apply difficulty filter
    const difficulty = difficultyFilter.value;
    if (difficulty) {
        filteredRecipes = filteredRecipes.filter(recipe => recipe.difficulty === difficulty);
    }

    // Apply search query
    if (query && query.trim()) {
        filteredRecipes = filteredRecipes.filter(recipe =>
            recipe.title.toLowerCase().includes(query.toLowerCase()) ||
            recipe.ingredients.some(ingredient =>
                ingredient.toLowerCase().includes(query.toLowerCase())
            )
        );
    }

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
    const isFavorited = favorites.includes(recipe.id);

    card.innerHTML = `
        <button class="favorite-btn ${isFavorited ? 'favorited' : ''}" onclick="toggleFavorite(${recipe.id})">
            ${isFavorited ? '❤️' : '🤍'}
        </button>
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

// Toggle favorite status
function toggleFavorite(recipeId) {
    if (favorites.includes(recipeId)) {
        favorites = favorites.filter(id => id !== recipeId);
    } else {
        favorites.push(recipeId);
    }

    localStorage.setItem('favorites', JSON.stringify(favorites));

    // Refresh current view
    if (currentView === 'all') {
        displayAllRecipes();
    } else {
        showFavorites();
    }
}

// Show all recipes
function showAllRecipes() {
    currentView = 'all';
    allTab.classList.add('active');
    favoritesTab.classList.remove('active');
    searchInput.value = '';
    difficultyFilter.value = '';
    displayAllRecipes();
}

// Show favorites
function showFavorites() {
    currentView = 'favorites';
    favoritesTab.classList.add('active');
    allTab.classList.remove('active');
    searchInput.value = '';
    difficultyFilter.value = '';

    const favoriteRecipes = recipes.filter(recipe => favorites.includes(recipe.id));
    displayRecipes(favoriteRecipes);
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

allTab.addEventListener('click', showAllRecipes);
favoritesTab.addEventListener('click', showFavorites);

difficultyFilter.addEventListener('change', () => {
    searchRecipes(searchInput.value);
});

// Load all recipes on page load
document.addEventListener('DOMContentLoaded', () => {
    displayAllRecipes();
});