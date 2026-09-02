import express from "express";

import protect from "../middleware/authMiddleware.js";

import {
  getRecipes,
  getRecipeById,
  getExternalRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe
} from "../controllers/recipeController.js";
import { getCityFood } from "../controllers/cityFoodController.js";

const router = express.Router();


// ==========================================
// GET ALL RECIPES
// ==========================================

router.get("/city/:food", getCityFood);
router.get("/", getRecipes);


// ==========================================
// GET EXTERNAL RECIPE
// IMPORTANT: This must come before /:id
// ==========================================

router.get(
  "/external/:id",
  getExternalRecipeById
);


// ==========================================
// GET LOCAL RECIPE BY ID
// ==========================================

router.get(
  "/:id",
  getRecipeById
);


// ==========================================
// CREATE RECIPE
// ==========================================

router.post(
  "/",
  protect,
  createRecipe
);


// ==========================================
// UPDATE RECIPE
// ==========================================

router.put(
  "/:id",
  protect,
  updateRecipe
);


// ==========================================
// DELETE RECIPE
// ==========================================

router.delete(
  "/:id",
  protect,
  deleteRecipe
);


export default router;