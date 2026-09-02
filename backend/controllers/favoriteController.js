import Recipe from "../models/Recipe.js";
import User from "../models/User.js";

export const getFavorites = async (req, res) => {
  const user = await User.findById(req.user._id).populate("favorites");
  res.json(user.favorites);
};

export const addFavorite = async (req, res) => {
  const recipe = await Recipe.findById(req.params.recipeId);
  if (!recipe) return res.status(404).json({ message: "Recipe not found" });

  await User.findByIdAndUpdate(req.user._id, {
    $addToSet: { favorites: recipe._id }
  });

  res.json({ message: "Added to favorites" });
};

export const removeFavorite = async (req, res) => {
  await User.findByIdAndUpdate(req.user._id, {
    $pull: { favorites: req.params.recipeId }
  });

  res.json({ message: "Removed from favorites" });
};
