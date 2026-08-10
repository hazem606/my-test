const recipesDatabase = [
    {
        name: "Classic Beef Burger",
        category: "American",
        difficulty: "Easy",
        description: "Juicy homemade burger with all the fixings",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
        prepTime: "15 min",
        cookTime: "20 min",
        servings: "4 people",
        ingredients: [
            "500g ground beef (80/20)",
            "4 burger buns",
            "4 slices cheddar cheese",
            "Lettuce leaves",
            "Tomato slices",
            "Red onion, sliced",
            "Pickles",
            "Burger sauce or condiments"
        ],
        instructions: [
            "Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center.",
            "Season patties generously with salt and pepper on both sides.",
            "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.",
            "Add cheese slices in the last minute of cooking and cover to melt.",
            "Toast burger buns lightly on the grill or in a pan."
        ],
        nutrition: {
            calories: 650,
            protein: 38,
            carbs: 42,
            fat: 35,
            fiber: 2,
            sodium: 920
        },
        chefTips: [
            "Don't press down on burgers while cooking - keeps them juicy",
            "Make indent in center to prevent burger from puffing up",
            "Let patties rest for 2-3 minutes before serving",
            "Toast buns for better texture and flavor"
        ]
    },
    {
        name: "Teriyaki Chicken Bowl",
        category: "Asian",
        difficulty: "Easy",
        description: "Sweet and savory chicken over rice with vegetables",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600",
        prepTime: "15 min",
        cookTime: "20 min",
        servings: "2 people",
        ingredients: [
            "400g chicken thighs, sliced",
            "1/2 cup teriyaki sauce",
            "2 cups cooked rice",
            "1 broccoli head, florets",
            "1 carrot, julienned",
            "Sesame seeds",
            "Green onions, sliced",
            "1 tablespoon sesame oil"
        ],
        instructions: [
            "Heat sesame oil in a pan. Cook chicken until browned on all sides.",
            "Add teriyaki sauce to chicken, simmer for 5 minutes until sauce thickens.",
            "Meanwhile, steam broccoli and carrots until tender-crisp.",
            "Divide rice between bowls.",
            "Top with teriyaki chicken and steamed vegetables."
        ],
        nutrition: {
            calories: 540,
            protein: 42,
            carbs: 58,
            fat: 14,
            fiber: 4,
            sodium: 1240
        },
        chefTips: [
            "Marinate the chicken for at least 30 minutes for deeper flavor",
            "Toast the sesame seeds for extra aroma",
            "Use low-sodium teriyaki sauce if watching your salt intake"
        ]
    },
    {
        name: "Creamy Spaghetti Carbonara",
        category: "Italian",
        difficulty: "Easy",
        description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
        image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600",
        prepTime: "15 min",
        cookTime: "20 min",
        servings: "4 people",
        ingredients: [
            "400g spaghetti",
            "200g pancetta, diced",
            "4 large eggs",
            "1 cup grated Pecorino Romano",
            "Black pepper, to taste",
            "Salt, to taste"
        ],
        instructions: [
            "Boil spaghetti in salted water until al dente.",
            "Cook pancetta in a pan until crispy.",
            "Whisk eggs with grated cheese and black pepper.",
            "Toss hot pasta with pancetta, then quickly mix in egg mixture off heat.",
            "Add reserved pasta water to reach desired creaminess."
        ],
        nutrition: {
            calories: 620,
            protein: 28,
            carbs: 65,
            fat: 26,
            fiber: 3,
            sodium: 890
        },
        chefTips: [
            "Use room temperature eggs for a smoother sauce consistency",
            "Work quickly when mixing eggs with hot pasta to avoid scrambling",
            "Reserve extra pasta water - it's the secret to perfect creaminess",
            "Freshly grated cheese makes all the difference in flavor",
            "Never add cream - authentic carbonara is made with eggs only"
        ]
    }
];

function updateWebpage(recipe) {
    document.getElementById("mealImg").src = recipe.image;
    document.getElementById("mealName").textContent = recipe.name;
    document.getElementById("mealDesc").textContent = recipe.description;
    document.getElementById("difficultyBadge").textContent = recipe.difficulty;
    document.getElementById("categoryBadge").textContent = recipe.category;
    document.getElementById("prepTime").textContent = recipe.prepTime;
    document.getElementById("cookTime").textContent = recipe.cookTime;
    document.getElementById("servings").textContent = recipe.servings;

    var ingredientsHTML = "";
    for (let index = 0; index < recipe.ingredients.length; index++) {
        ingredientsHTML += "<li>" + recipe.ingredients[index] + "</li>";
    }
    document.getElementById("ingredientsList").innerHTML = ingredientsHTML;

    var instructionsHTML = "";
    for (let index = 0; index < recipe.instructions.length; index++) {
        instructionsHTML += "<li>" + recipe.instructions[index] + "</li>";
    }
    document.getElementById("instructionsList").innerHTML = instructionsHTML;

    var tipsHTML = "";
    for (let index = 0; index < recipe.chefTips.length; index++) {
        tipsHTML += "<li>" + recipe.chefTips[index] + "</li>";
    }
    document.getElementById("tipsList").innerHTML = tipsHTML;

    const stats = recipe.nutrition;
    document.getElementById("nutritionGrid").innerHTML = `
        <div class="col-md-6">
          <div class="nutrition-card nut-calories">
            <span class="info"><i class="fa-solid fa-fire-flame-simple"></i> Calories</span>
            <span class="value">${stats.calories} kcal</span>
          </div>
        </div>
        <div class="col-md-6">
          <div class="nutrition-card nut-protein">
            <span class="info"><i class="fa-solid fa-dumbbell"></i> Protein</span>
            <span class="value">${stats.protein}g</span>
          </div>
        </div>
        <div class="col-md-6">
          <div class="nutrition-card nut-carbs">
            <span class="info"><i class="fa-solid fa-wheat-awn"></i> Carbohydrates</span>
            <span class="value">${stats.carbs}g</span>
          </div>
        </div>
        <div class="col-md-6">
          <div class="nutrition-card nut-fat">
            <span class="info"><i class="fa-solid fa-droplet"></i> Fat</span>
            <span class="value">${stats.fat}g</span>
          </div>
        </div>
        <div class="col-md-6">
          <div class="nutrition-card nut-fiber">
            <span class="info"><i class="fa-solid fa-seedling"></i> Fiber</span>
            <span class="value">${stats.fiber}g</span>
          </div>
        </div>
        <div class="col-md-6">
          <div class="nutrition-card nut-sodium">
            <span class="info"><i class="fa-solid fa-cube" style="color: rgb(190, 140, 237);"></i> Sodium </span>
            <span class="value">${stats.sodium}mg</span>
          </div>
        </div>
    `;
}

function pickRandomRecipe() {
    const databaseSize = recipesDatabase.length;
    const randomFraction = Math.random();
    const randomIndex = Math.floor(randomFraction * databaseSize);
    return recipesDatabase[randomIndex];
}

const initialRecipe = pickRandomRecipe();
updateWebpage(initialRecipe);

const actionButton = document.getElementById("tryBtn");
actionButton.addEventListener("click", function () {
    const nextRecipe = pickRandomRecipe();
    updateWebpage(nextRecipe);
});