import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import React from "react";
export default function RecipeDetails() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    api.get(`/recipes/${id}`).then(({ data }) => setRecipe(data));
  }, [id]);

  if (!recipe) return <p className="empty">Loading...</p>;

  return (
    <main className="details">
      <img src={recipe.image} alt={recipe.title} />
      <div>
        <div className="meta">{recipe.cuisine} • {recipe.difficulty} • {recipe.cookingTime} min</div>
        <h1>{recipe.title}</h1>
        <p>{recipe.description}</p>
        <h2>Ingredients</h2>
        <ul>{recipe.ingredients.map((item, i) => <li key={i}>{item}</li>)}</ul>
        <h2>Instructions</h2>
        <ol>{recipe.instructions.map((item, i) => <li key={i}>{item}</li>)}</ol>
      </div>
    </main>
  );
}
