import React, { useState } from "react";

const image = (file) =>
  `https://commons.wikimedia.org/wiki/Special:Redirect/file/${encodeURIComponent(file)}`;

const foodImages = {
  "Biryani": "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&fm=jpg&q=85&w=1400",
  "Idli": image("IDli.jpg"),
  "Dosa": image("MASALA DOSA.jpg"),
  "Pongal": image("Pongal Dish.JPG"),
  "Jigarthanda": image("Jigarthanda.JPG"),
  "Parotta": image("An image of Parotta.jpg"),
  "Thanjavur Meals": image("South Indian Meal.jpg"),
  "Kumbakonam Degree Coffee": image("Kumbakonam Degree Coffee.jpg"),
  "Kothu Parotta": image("Kothu Parotta.jpg"),
  "South Indian Meals": image("South indian meal 2025.jpg")
};

const cityImages = {
  Chennai: image("Chennai Skyline.jpg"),
  Madurai: image("Madurai meenakshi temple.jpg"),
  Thanjavur: image("Thanjavur Brihadeeshwara Temple.jpg"),
  Coimbatore: image("Panoramic View of Coimbatore from Atop Marudhamalai Temple.jpg")
};

const cities = [
  {
    name: "Chennai",
    subtitle: "Classic South Indian flavours & city favourites",
    icon: "⌖",
    foods: [
      { name: "Biryani", emoji: "🍛" },
      { name: "Idli", emoji: "🥣" },
      { name: "Dosa", emoji: "🥞" },
      { name: "Pongal", emoji: "🍚" }
    ]
  },
  {
    name: "Madurai",
    subtitle: "Legendary street food & refreshing treats",
    icon: "✦",
    foods: [
      { name: "Jigarthanda", emoji: "🥤" },
      { name: "Parotta", emoji: "🫓" },
      { name: "Biryani", emoji: "🍛" }
    ]
  },
  {
    name: "Thanjavur",
    subtitle: "Heritage meals & famous filter coffee",
    icon: "✺",
    foods: [
      { name: "Thanjavur Meals", emoji: "🍱" },
      { name: "Kumbakonam Degree Coffee", emoji: "☕" }
    ]
  },
  {
    name: "Coimbatore",
    subtitle: "Comfort food with a local Coimbatore touch",
    icon: "✿",
    foods: [
      { name: "Kothu Parotta", emoji: "🍳" },
      { name: "South Indian Meals", emoji: "🍱" }
    ]
  }
];

export default function CityFoodExplorer({ onFoodSelect }) {
  const [selectedCity, setSelectedCity] = useState(null);

  const chooseFood = (food) => {
    setSelectedCity(null);
    onFoodSelect?.(food.name);
  };

  return (
    <section className="city-explorer">
      <div className="section-rule" />
      <div className="city-heading">
        <div>
          <span className="city-eyebrow">TAMIL NADU FOOD GUIDE</span>
          <h2>Explore by <span>City</span></h2>
          <p>Choose a city and discover its signature dishes.</p>
        </div>
        <div className="city-heading-icon">⌖</div>
      </div>

      <div className="city-grid">
        {cities.map((city) => (
          <button
            type="button"
            className="city-card"
            key={city.name}
            onClick={() => setSelectedCity(city)}
          >
            <div className="city-image-wrap">
              <img src={cityImages[city.name]} alt={`${city.name} landmark`} loading="lazy" />
              <div className="city-image-shade" />
              <div className="city-image-title">
                <span>{city.icon}</span> {city.name}
              </div>
              <div className="city-count">{city.foods.length} Famous Foods</div>
            </div>

            <div className="city-card-content">
              <div className="city-card-top">
                <span className="city-kicker">FOOD CITY</span>
                <span className="city-arrow">↗</span>
              </div>
              <h3>{city.name}</h3>
              <p>{city.subtitle}</p>
              <div className="city-food-preview">
                {city.foods.map((food) => (
                  <span key={food.name}>{food.emoji} {food.name}</span>
                ))}
              </div>
              <span className="explore-link">Explore foods <b>→</b></span>
            </div>
          </button>
        ))}
      </div>

      {selectedCity && (
        <div className="city-modal-backdrop" onClick={() => setSelectedCity(null)}>
          <div className="city-modal" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setSelectedCity(null)}>×</button>
            <div className="modal-hero">
              <img src={cityImages[selectedCity.name]} alt={selectedCity.name} />
              <div>
                <span>{selectedCity.icon} {selectedCity.name}</span>
                <h2>What are you craving?</h2>
                <p>Pick a signature dish to open its recipe and ingredients.</p>
              </div>
            </div>
            <div className="food-choice-grid">
              {selectedCity.foods.map((food) => (
                <button type="button" className="food-choice" key={food.name} onClick={() => chooseFood(food)}>
                  <img src={foodImages[food.name]} alt={food.name} />
                  <span>
                    <strong>{food.emoji} {food.name}</strong>
                    <small>View recipe & ingredients</small>
                  </span>
                  <b>→</b>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
