var recipes = [
    {
        image: "https://images.unsplash.com/photo-1528736235302-52922df5c122?w=600",
        name: "Caprese Sandwich",
        description: "Fresh Italian sandwich with mozzarella, tomato, and basil",
        rating: 4.5,
        reviews: 189,
        difficulty: "Easy",
        cuisine: "Italian",
        prepTime: "10 min",
        cookTime: "5 min",
        servings: "2 people",
        ingredients: [
            "1 ciabatta bread",
            "200g fresh mozzarella, sliced",
            "2 large tomatoes, sliced",
            "Fresh basil leaves",
            "3 tablespoons pesto",
            "2 tablespoons balsamic glaze",
            "Olive oil",
            "Salt and pepper"
        ],
        instructions: [
            "Slice ciabatta bread in half horizontally.",
            "Toast bread lightly until just crispy.",
            "Spread pesto on both sides of bread.",
            "Layer mozzarella slices, tomato slices, and fresh basil leaves.",
            "Drizzle with olive oil and balsamic glaze. Season with salt and pepper."
        ],
        nutrition: [
            { label: "Calories", value: "480 kcal", faIcon: "fa-fire",      iconColor: "#FF9800" },
            { label: "Protein",  value: "22g",      faIcon: "fa-dumbbell",  iconColor: "#2196F3" },
            { label: "Carbs",    value: "48g",      faIcon: "fa-wheat-awn", iconColor: "#FFC107" },
            { label: "Fat",      value: "22g",      faIcon: "fa-droplet",   iconColor: "#E91E63" },
            { label: "Fiber",    value: "3g",       faIcon: "fa-seedling",  iconColor: "#4CAF50" },
            { label: "Sodium",   value: "680mg",    faIcon: "fa-shaker",    iconColor: "#9E9E9E" }
        ],
        chefTips: [
            "Use ripe, in-season tomatoes for best flavor.",
            "Buffalo mozzarella is traditional but harder to slice.",
            "Toast bread lightly - not too crispy.",
            "Add prosciutto or salami for a heartier sandwich."
        ]
    },
    {
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
        name: "Classic Cheeseburger",
        description: "Juicy American beef burger with cheddar cheese and secret sauce",
        rating: 4.8,
        reviews: 312,
        difficulty: "Medium",
        cuisine: "American",
        prepTime: "15 min",
        cookTime: "12 min",
        servings: "4 people",
        ingredients: [
            "500g ground beef (80/20)",
            "4 burger buns",
            "4 slices cheddar cheese",
            "2 tomatoes, sliced",
            "1 onion, sliced",
            "Lettuce leaves",
            "4 tablespoons mayonnaise",
            "2 tablespoons ketchup",
            "1 tablespoon mustard",
            "Salt and black pepper"
        ],
        instructions: [
            "Mix ground beef with salt and pepper, form into 4 equal patties.",
            "Heat grill or pan over high heat.",
            "Cook patties for 4-5 minutes per side until desired doneness.",
            "Add cheese slice on top during last minute of cooking.",
            "Mix mayo, ketchup, and mustard to make the secret sauce.",
            "Toast buns lightly, spread sauce, and assemble with toppings."
        ],
        nutrition: [
            { label: "Calories", value: "650 kcal", faIcon: "fa-fire",      iconColor: "#FF9800" },
            { label: "Protein",  value: "38g",      faIcon: "fa-dumbbell",  iconColor: "#2196F3" },
            { label: "Carbs",    value: "42g",      faIcon: "fa-wheat-awn", iconColor: "#FFC107" },
            { label: "Fat",      value: "35g",      faIcon: "fa-droplet",   iconColor: "#E91E63" },
            { label: "Fiber",    value: "2g",       faIcon: "fa-seedling",  iconColor: "#4CAF50" },
            { label: "Sodium",   value: "820mg",    faIcon: "fa-shaker",    iconColor: "#9E9E9E" }
        ],
        chefTips: [
            "Don't press the patty while cooking - it squeezes out the juices.",
            "Use 80/20 ground beef for a juicy burger.",
            "Let the patties rest for 2 minutes before serving.",
            "Butter the buns before toasting for extra flavor."
        ]
    },
    {
        image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600",
        name: "Chicken Tacos",
        description: "Spicy Mexican street-style chicken tacos with fresh salsa",
        rating: 4.7,
        reviews: 245,
        difficulty: "Easy",
        cuisine: "Mexican",
        prepTime: "20 min",
        cookTime: "15 min",
        servings: "3 people",
        ingredients: [
            "400g chicken breast, diced",
            "8 small corn tortillas",
            "1 teaspoon cumin",
            "1 teaspoon chili powder",
            "1 teaspoon garlic powder",
            "2 tomatoes, diced",
            "1 onion, diced",
            "Fresh cilantro",
            "2 limes",
            "Sour cream",
            "Salt and pepper"
        ],
        instructions: [
            "Season diced chicken with cumin, chili powder, garlic powder, salt, and pepper.",
            "Heat oil in a pan over medium-high heat.",
            "Cook chicken for 6-8 minutes until fully cooked through.",
            "Make fresh salsa by mixing diced tomatoes, onion, and cilantro with lime juice.",
            "Warm tortillas in a dry pan for 30 seconds each side.",
            "Assemble tacos with chicken, salsa, and sour cream. Squeeze lime on top."
        ],
        nutrition: [
            { label: "Calories", value: "380 kcal", faIcon: "fa-fire",      iconColor: "#FF9800" },
            { label: "Protein",  value: "32g",      faIcon: "fa-dumbbell",  iconColor: "#2196F3" },
            { label: "Carbs",    value: "35g",      faIcon: "fa-wheat-awn", iconColor: "#FFC107" },
            { label: "Fat",      value: "10g",      faIcon: "fa-droplet",   iconColor: "#E91E63" },
            { label: "Fiber",    value: "4g",       faIcon: "fa-seedling",  iconColor: "#4CAF50" },
            { label: "Sodium",   value: "520mg",    faIcon: "fa-shaker",    iconColor: "#9E9E9E" }
        ],
        chefTips: [
            "Marinate chicken for at least 30 minutes for more flavor.",
            "Use corn tortillas for authentic street taco taste.",
            "Double the tortillas - they tend to tear with fillings.",
            "Add pickled red onions for extra zing."
        ]
    },
    {
        image: "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=600",
        name: "Spaghetti Bolognese",
        description: "Classic Italian meat sauce slow-cooked with herbs and tomatoes",
        rating: 4.9,
        reviews: 421,
        difficulty: "Medium",
        cuisine: "Italian",
        prepTime: "15 min",
        cookTime: "45 min",
        servings: "4 people",
        ingredients: [
            "400g spaghetti",
            "500g ground beef",
            "2 cans crushed tomatoes",
            "1 onion, finely chopped",
            "4 garlic cloves, minced",
            "2 carrots, finely diced",
            "2 celery stalks, finely diced",
            "1 cup red wine",
            "2 tablespoons tomato paste",
            "1 teaspoon dried oregano",
            "1 teaspoon dried basil",
            "Parmesan cheese for serving",
            "Salt and pepper"
        ],
        instructions: [
            "Heat olive oil in a large pan, saute onion, carrot, and celery for 5 minutes.",
            "Add garlic and cook for 1 more minute.",
            "Add ground beef and cook, breaking it up, until browned.",
            "Pour in red wine and let it reduce by half.",
            "Add crushed tomatoes and tomato paste. Stir well.",
            "Add oregano and basil. Simmer on low heat for 30-40 minutes.",
            "Cook spaghetti according to package instructions.",
            "Serve sauce over pasta with grated Parmesan."
        ],
        nutrition: [
            { label: "Calories", value: "720 kcal", faIcon: "fa-fire",      iconColor: "#FF9800" },
            { label: "Protein",  value: "42g",      faIcon: "fa-dumbbell",  iconColor: "#2196F3" },
            { label: "Carbs",    value: "78g",      faIcon: "fa-wheat-awn", iconColor: "#FFC107" },
            { label: "Fat",      value: "24g",      faIcon: "fa-droplet",   iconColor: "#E91E63" },
            { label: "Fiber",    value: "6g",       faIcon: "fa-seedling",  iconColor: "#4CAF50" },
            { label: "Sodium",   value: "680mg",    faIcon: "fa-shaker",    iconColor: "#9E9E9E" }
        ],
        chefTips: [
            "The longer it simmers, the better the flavor.",
            "Use a mix of pork and beef for a richer sauce.",
            "Add a pinch of nutmeg - it is the secret Italian trick.",
            "Always add pasta water to loosen the sauce if needed."
        ]
    },
    {
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600",
        name: "Greek Salad",
        description: "Light Mediterranean salad with feta, olives, and fresh vegetables",
        rating: 4.3,
        reviews: 156,
        difficulty: "Easy",
        cuisine: "Greek",
        prepTime: "15 min",
        cookTime: "0 min",
        servings: "2 people",
        ingredients: [
            "3 large tomatoes, cut into chunks",
            "1 cucumber, sliced",
            "1 red onion, thinly sliced",
            "200g feta cheese, cubed",
            "100g Kalamata olives",
            "1 green bell pepper, sliced",
            "4 tablespoons extra virgin olive oil",
            "1 tablespoon red wine vinegar",
            "1 teaspoon dried oregano",
            "Salt and black pepper"
        ],
        instructions: [
            "Chop tomatoes, cucumber, and bell pepper into chunky pieces.",
            "Thinly slice the red onion.",
            "Combine all vegetables in a large bowl.",
            "Add olives and feta cheese on top.",
            "Drizzle with olive oil and red wine vinegar.",
            "Sprinkle oregano, salt, and pepper. Serve immediately."
        ],
        nutrition: [
            { label: "Calories", value: "290 kcal", faIcon: "fa-fire",      iconColor: "#FF9800" },
            { label: "Protein",  value: "11g",      faIcon: "fa-dumbbell",  iconColor: "#2196F3" },
            { label: "Carbs",    value: "14g",      faIcon: "fa-wheat-awn", iconColor: "#FFC107" },
            { label: "Fat",      value: "22g",      faIcon: "fa-droplet",   iconColor: "#E91E63" },
            { label: "Fiber",    value: "4g",       faIcon: "fa-seedling",  iconColor: "#4CAF50" },
            { label: "Sodium",   value: "760mg",    faIcon: "fa-shaker",    iconColor: "#9E9E9E" }
        ],
        chefTips: [
            "Never crumble the feta - cut it in thick slabs like the Greeks do.",
            "Let the salad rest 10 minutes before serving for the juices to mix.",
            "Use the best olive oil you can afford - it makes a huge difference.",
            "Add fresh mint leaves for an extra Mediterranean touch."
        ]
    },
    {
        image: "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=600",
        name: "Chicken Fried Rice",
        description: "Quick and flavorful Asian fried rice with vegetables and egg",
        rating: 4.6,
        reviews: 278,
        difficulty: "Medium",
        cuisine: "Asian",
        prepTime: "10 min",
        cookTime: "20 min",
        servings: "4 people",
        ingredients: [
            "3 cups cooked rice (day-old works best)",
            "300g chicken breast, diced",
            "3 eggs, beaten",
            "1 cup frozen peas and carrots",
            "4 green onions, chopped",
            "4 tablespoons soy sauce",
            "2 tablespoons sesame oil",
            "3 garlic cloves, minced",
            "1 teaspoon ginger, grated",
            "2 tablespoons vegetable oil",
            "Salt and pepper"
        ],
        instructions: [
            "Heat oil in a wok or large pan over high heat.",
            "Add chicken and cook until golden, about 5-6 minutes. Set aside.",
            "Add garlic and ginger, stir-fry for 30 seconds.",
            "Push everything to the side, scramble the beaten eggs in the empty space.",
            "Add rice and break up any clumps. Stir everything together.",
            "Add peas and carrots, return chicken to the pan.",
            "Pour in soy sauce and sesame oil. Toss everything well.",
            "Garnish with green onions and serve hot."
        ],
        nutrition: [
            { label: "Calories", value: "520 kcal", faIcon: "fa-fire",      iconColor: "#FF9800" },
            { label: "Protein",  value: "34g",      faIcon: "fa-dumbbell",  iconColor: "#2196F3" },
            { label: "Carbs",    value: "58g",      faIcon: "fa-wheat-awn", iconColor: "#FFC107" },
            { label: "Fat",      value: "14g",      faIcon: "fa-droplet",   iconColor: "#E91E63" },
            { label: "Fiber",    value: "3g",       faIcon: "fa-seedling",  iconColor: "#4CAF50" },
            { label: "Sodium",   value: "980mg",    faIcon: "fa-shaker",    iconColor: "#9E9E9E" }
        ],
        chefTips: [
            "Always use cold, day-old rice - fresh rice makes it mushy.",
            "Cook on the highest heat possible for that smoky wok flavor.",
            "Do not overcrowd the pan - cook in batches if needed.",
            "Add a splash of oyster sauce at the end for extra depth."
        ]
    }
];

var currentRecipeIndex = 0;
function getRandomRecipeIndex() {
    var newIndex = currentRecipeIndex;
    for (var i = 0; i < 10; i++) {
        newIndex = Math.floor(Math.random() * recipes.length);
        if (newIndex !== currentRecipeIndex) {
            break;
        }
    }
    return newIndex;
}

function buildIngredientsList(recipe) {
    var html = "";
    for (var i = 0; i < recipe.ingredients.length; i++) {
        html = html + '<div class="d-flex align-items-center gap-3">';
        html = html + '<span class="d-flex align-items-center justify-content-center text-white fw-bold rounded-circle" style="background-color:#F54900;width:28px;height:28px;min-width:28px;font-size:0.85rem;">' + (i + 1) + '</span>';
        html = html + '<span style="color:#4a4a4a;font-weight:500;">' + recipe.ingredients[i] + '</span>';
        html = html + '</div>';
    }
    return html;
}

function buildInstructionsList(recipe) {
    var html = "";
    for (var i = 0; i < recipe.instructions.length; i++) {
        html = html + '<div class="d-flex align-items-center gap-3">';
        html = html + '<span class="d-flex align-items-center justify-content-center text-white fw-bold rounded-circle" style="background-color:#F54900;width:28px;height:28px;min-width:28px;font-size:0.85rem;">' + (i + 1) + '</span>';
        html = html + '<span style="color:#4a4a4a;font-weight:500;">' + recipe.instructions[i] + '</span>';
        html = html + '</div>';
    }
    return html;
}

function buildNutritionList(recipe) {
    var html = '<div class="row g-3">';
    for (var i = 0; i < recipe.nutrition.length; i++) {
        var item = recipe.nutrition[i];
        html = html + '<div class="col-6">';
        html = html + '<div class="p-3 rounded-3 d-flex justify-content-between align-items-center" style="background-color:#F8F9FA;">';
        html = html + '<span style="color:#4a4a4a;font-weight:500;"><i class="fa-solid ' + item.faIcon + ' me-2" style="color:' + item.iconColor + ';"></i>' + item.label + '</span>';
        html = html + '<span class="fw-bold" style="color:#2b2b2b;">' + item.value + '</span>';
        html = html + '</div>';
        html = html + '</div>';
    }
    html = html + '</div>';
    return html;
}

function buildChefTipsList(recipe) {
    var html = "";
    for (var i = 0; i < recipe.chefTips.length; i++) {
        html = html + '<div class="p-3 rounded-3 border-start border-4 d-flex align-items-center gap-3" style="background-color:#FFF8EC;border-color:#F54900 !important;">';
        html = html + '<i class="fa-solid fa-circle-check" style="color:#F54900;font-size:1.1rem;"></i>';
        html = html + '<span style="color:#4a4a4a;font-weight:500;">' + recipe.chefTips[i] + '</span>';
        html = html + '</div>';
    }
    return html;
}

function displayRecipe(index) {
    var recipe = recipes[index];

    document.getElementById("recipe-image").src = recipe.image;
    document.getElementById("recipe-image").alt = recipe.name;

    document.getElementById("recipe-title").textContent = recipe.name;
    document.getElementById("recipe-description").textContent = recipe.description;

    document.getElementById("recipe-rating").textContent = recipe.rating;
    document.getElementById("recipe-reviews").textContent = "(" + recipe.reviews + " reviews)";

    document.getElementById("recipe-difficulty").textContent = recipe.difficulty;
    document.getElementById("recipe-cuisine").textContent = recipe.cuisine;

    document.getElementById("recipe-prep-time").textContent = recipe.prepTime;
    document.getElementById("recipe-cook-time").textContent = recipe.cookTime;
    document.getElementById("recipe-servings").textContent = recipe.servings;

    document.getElementById("ingredients-list").innerHTML = buildIngredientsList(recipe);
    document.getElementById("instructions-list").innerHTML = buildInstructionsList(recipe);
    document.getElementById("nutrition-list").innerHTML = buildNutritionList(recipe);
    document.getElementById("chef-tips-list").innerHTML = buildChefTipsList(recipe);
}

document.getElementById("try-another-btn").addEventListener("click", function() {
    currentRecipeIndex = getRandomRecipeIndex();
    displayRecipe(currentRecipeIndex);
    document.getElementById("tab-ingredients").click();
});

currentRecipeIndex = Math.floor(Math.random() * recipes.length);
displayRecipe(currentRecipeIndex);