import React, { useEffect, useState } from "react";
import RecipeCard from "../components/RecipeCard";
import api from "../services/api";

export default function Favorites() {
  const [recipes, setRecipes] = useState([]);

  const load = async () => {
    try {
      const { data } = await api.get("/favorites");
      setRecipes(data);
    } catch (error) {
      console.error("Favorites Error:", error);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (id) => {
    await api.delete(`/favorites/${id}`);
    load();
  };

  return (
    <main>
      <h1 className="page-title">My Favorites ❤️</h1>

      <section className="grid">
        {recipes.map((recipe) => (
          <RecipeCard
            key={recipe._id}
            recipe={recipe}
            favorite
            onFavorite={remove}
          />
        ))}
      </section>

      {!recipes.length && (
        <p className="empty">No favorites yet.</p>
      )}
    </main>
  );
}