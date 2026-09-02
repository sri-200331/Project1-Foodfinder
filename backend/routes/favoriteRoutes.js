import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
  getFavorites,
  addFavorite,
  removeFavorite
} from "../controllers/favoriteController.js";

const router = express.Router();

router.get("/", protect, getFavorites);
router.post("/:recipeId", protect, addFavorite);
router.delete("/:recipeId", protect, removeFavorite);

export default router;
