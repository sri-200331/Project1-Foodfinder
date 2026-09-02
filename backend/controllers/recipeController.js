import Recipe from "../models/Recipe.js";

// ==========================================
// GET RECIPES
// MongoDB + External API
// ==========================================

export const getRecipes = async (req, res) => {
  try {
    const {
      search = "",
      category = "",
      cuisine = "",
      difficulty = ""
    } = req.query;

    let query = {};

    // -------------------------------
    // SEARCH
    // -------------------------------

    if (search.trim() !== "") {
      let searchText = search.trim();

      // Common spelling corrections
      const aliases = {
        briyani: "biryani",
        biriyani: "biryani",
        dosai: "dosa",
        idly: "idli"
      };

      searchText =
        aliases[searchText.toLowerCase()] || searchText;

      query.$or = [
        {
          title: {
            $regex: searchText,
            $options: "i"
          }
        },
        {
          category: {
            $regex: searchText,
            $options: "i"
          }
        },
        {
          cuisine: {
            $regex: searchText,
            $options: "i"
          }
        }
      ];
    }

    // -------------------------------
    // CATEGORY
    // -------------------------------

    if (category.trim() !== "") {
      query.category = category;
    }

    // -------------------------------
    // CUISINE
    // -------------------------------

    if (cuisine.trim() !== "") {
      query.cuisine = cuisine;
    }

    // -------------------------------
    // DIFFICULTY
    // -------------------------------

    if (difficulty.trim() !== "") {
      query.difficulty = difficulty;
    }

    // -------------------------------
    // SEARCH MONGODB
    // -------------------------------

    const localRecipes = await Recipe.find(query);

    // If MongoDB has results
    if (localRecipes.length > 0) {
      return res.status(200).json(localRecipes);
    }

    // -------------------------------
    // SEARCH EXTERNAL API
    // -------------------------------

    if (search.trim() !== "") {
      let searchText = search.trim();

      const aliases = {
        briyani: "biryani",
        biriyani: "biryani",
        dosai: "dosa",
        idly: "idli"
      };

      searchText =
        aliases[searchText.toLowerCase()] || searchText;

      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(
          searchText
        )}`
      );

      const data = await response.json();

      // No external results
      if (!data.meals) {
        return res.status(200).json([]);
      }

      // Convert external API response
      const externalRecipes = data.meals.map((meal) => ({
        _id: `external_${meal.idMeal}`,

        title: meal.strMeal,

        image: meal.strMealThumb,

        category: meal.strCategory || "",

        cuisine: meal.strArea || "",

        difficulty: "Medium",

        ingredients: [],

        instructions: meal.strInstructions || "",

        source: "external",

        externalId: meal.idMeal
      }));

      return res.status(200).json(externalRecipes);
    }

    // No results
    return res.status(200).json([]);

  } catch (error) {
    console.error("Recipe search error:", error);

    res.status(500).json({
      message: "Failed to fetch recipes"
    });
  }
};


// ==========================================
// GET LOCAL RECIPE BY ID
// ==========================================

export const getRecipeById = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({
        message: "Recipe not found"
      });
    }

    res.json(recipe);

  } catch (error) {
    res.status(400).json({
      message: "Invalid recipe id"
    });
  }
};


// ==========================================
// GET EXTERNAL RECIPE BY ID
// ==========================================

export const getExternalRecipeById = async (req, res) => {
  try {
    const { id } = req.params;

    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
    );

    const data = await response.json();

    if (!data.meals) {
      return res.status(404).json({
        message: "External recipe not found"
      });
    }

    res.status(200).json(data.meals[0]);

  } catch (error) {
    console.error(
      "External recipe error:",
      error
    );

    res.status(500).json({
      message: "Failed to fetch external recipe"
    });
  }
};


// ==========================================
// CREATE RECIPE
// ==========================================

export const createRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.create({
      ...req.body,
      createdBy: req.user._id
    });

    res.status(201).json(recipe);

  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
};


// ==========================================
// UPDATE RECIPE
// ==========================================

export const updateRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({
        message: "Recipe not found"
      });
    }

    recipe.set(req.body);

    const updated = await recipe.save();

    res.json(updated);

  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
};


// ==========================================
// DELETE RECIPE
// ==========================================

export const deleteRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findByIdAndDelete(
      req.params.id
    );

    if (!recipe) {
      return res.status(404).json({
        message: "Recipe not found"
      });
    }

    res.json({
      message: "Recipe deleted"
    });

  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
};