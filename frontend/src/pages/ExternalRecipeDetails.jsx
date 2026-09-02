import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

export default function ExternalRecipeDetails() {

  const { id } = useParams();

  const [recipe, setRecipe] = useState(null);

  const [loading, setLoading] = useState(true);


  useEffect(() => {

    const loadRecipe = async () => {

      try {

        const response = await api.get(
          `/recipes/external/${id}`
        );

        setRecipe(response.data);

      } catch (error) {

        console.error(
          "Recipe details error:",
          error
        );

      } finally {

        setLoading(false);

      }

    };

    loadRecipe();

  }, [id]);


  if (loading) {
    return (
      <h2>
        Loading recipe... 🍳
      </h2>
    );
  }


  if (!recipe) {
    return (
      <h2>
        Recipe not found
      </h2>
    );
  }


  return (

    <main className="recipe-details">

      <img
        src={recipe.strMealThumb}
        alt={recipe.strMeal}
      />


      <h1>
        {recipe.strMeal}
      </h1>


      <p>
        Category: {recipe.strCategory}
      </p>


      <p>
        Cuisine: {recipe.strArea}
      </p>


      <h2>
        Ingredients
      </h2>


      <ul>

        {Array.from(
          { length: 20 },
          (_, index) => {

            const ingredient =
              recipe[
                `strIngredient${index + 1}`
              ];

            const measure =
              recipe[
                `strMeasure${index + 1}`
              ];

            if (!ingredient) return null;

            return (
              <li key={index}>

                {ingredient}
                {" - "}
                {measure}

              </li>
            );

          }
        )}

      </ul>


      <h2>
        Instructions
      </h2>


      <p>
        {recipe.strInstructions}
      </p>

    </main>

  );
}