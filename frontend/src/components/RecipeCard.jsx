import React from "react";
import { Link } from "react-router-dom";

export default function RecipeCard({ recipe, favorite, onFavorite }) {
  return (
    <article className="card">
      <img src={recipe.image} alt={recipe.title} />
      <div className="card-body">
        <div className="meta">{recipe.cuisine} • {recipe.cookingTime} min</div>
        <h3>{recipe.title}</h3>
        <p>{recipe.description}</p>
        <div className="actions">
<Link
  to={
    recipe.source === "external"
      ? `/external-recipes/${recipe.externalId}`
      : `/recipes/${recipe._id}`
  }
>
  View Recipe
</Link>          {onFavorite && (
            <button className="heart" onClick={() => onFavorite(recipe._id)}>
              {favorite ? "❤️" : "♡"}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
