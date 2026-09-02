import React, { useEffect, useState } from "react";
import RecipeCard from "../components/RecipeCard";
import api from "../services/api";
import CityFoodExplorer from "../components/CityFoodExplorer";


const SearchIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

const SparkleIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="m12 2 1.9 6.1L20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9L12 2Zm7 14 .9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16Z"/>
  </svg>
);

export default function Home() {
  const [recipes, setRecipes] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);
  const [cityFood, setCityFood] = useState(null);

  const loadRecipes = async () => {
    try {
      setLoading(true);

      const response = await api.get("/recipes", {
        params: {
          search: search.trim(),
          category
        }
      });

      setRecipes(response.data || []);
    } catch (error) {
      console.error("Recipe loading error:", error);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRecipes();
  }, [search, category]);

  const handleSearch = (e) => {
    e?.preventDefault();
    setCityFood(null);
    setSearch(searchInput.trim());
  };

  const handleCityFoodSelect = async (food) => {
    try {
      setLoading(true);
      setSearchInput("");
      setSearch("");
      setCategory("");

      const response = await api.get(`/recipes/city/${encodeURIComponent(food)}`);
      setCityFood(response.data);
      setRecipes([]);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      console.error("City food loading error:", error);
      setCityFood(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="hero">
        <div className="hero-orb hero-orb-one" />
        <div className="hero-orb hero-orb-two" />

        <div className="hero-content">
          <div className="hero-badge"><SparkleIcon size={14} /> FIND • COOK • ENJOY</div>
          <h1>Discover your next <span>favourite</span> recipe 🍲</h1>
          <p>Search delicious recipes or explore the signature flavours of Tamil Nadu.</p>

          <form className="search-container search-container-premium" onSubmit={handleSearch}>
            <div className="search-input-wrap">
              <SearchIcon size={19} />
              <input
                type="text"
                placeholder="Search recipes like Biryani, Dosa..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
              />
              {searchInput && (
                <button
                  type="button"
                  className="search-clear"
                  onClick={() => setSearchInput("")}
                  aria-label="Clear search"
                >×</button>
              )}
            </div>

            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">All categories</option>
              <option value="Breakfast">Breakfast</option>
              <option value="Lunch">Lunch</option>
              <option value="Dinner">Dinner</option>
              <option value="Dessert">Dessert</option>
            </select>

            <button type="submit" className="search-btn">
              <SearchIcon size={18} />
              <span>Search</span>
            </button>
          </form>

          <div className="search-suggestions">
            <span>Try:</span>
            {['Biryani', 'Dosa', 'Pasta', 'Chicken'].map((item) => (
              <button key={item} type="button" onClick={() => { setSearchInput(item); setCityFood(null); setSearch(item); }}>
                {item}
              </button>
            ))}
          </div>
        </div>
      </section>

      <CityFoodExplorer onFoodSelect={handleCityFoodSelect} />

      <main>
        {cityFood && !loading ? (
          <section className="city-result-shell">
            <div className="city-result-head">
              <div>
                <span className="city-eyebrow">SIGNATURE DISH</span>
                <h2>{cityFood.title}</h2>
                <p>{cityFood.city} · {cityFood.cuisine} · {cityFood.cookingTime} min</p>
              </div>
              <button className="clear-city" onClick={() => setCityFood(null)}>Clear ×</button>
            </div>

            <article className="premium-recipe-card">
              <img src={cityFood.image} alt={cityFood.title} />
              <div className="premium-recipe-body">
                <span className="recipe-pill">{cityFood.city.toUpperCase()}</span>
                <h3>{cityFood.title}</h3>
                <p>{cityFood.description}</p>
                <h4>Ingredients</h4>
                <div className="ingredient-chips">
                  {cityFood.ingredients.map((x) => <span key={x}>{x}</span>)}
                </div>
                <h4>Quick method</h4>
                <ol>{cityFood.instructions.map((x) => <li key={x}>{x}</li>)}</ol>
              </div>
            </article>
          </section>
        ) : loading ? (
          <div className="empty"><span className="loading-dot" /> Searching recipes...</div>
        ) : recipes.length > 0 ? (
          <section className="grid">
            {recipes.map((recipe) => <RecipeCard key={recipe._id} recipe={recipe} />)}
          </section>
        ) : (
          <p className="empty">No recipes found. Try another dish.</p>
        )}
      </main>
    </>
  );
}
