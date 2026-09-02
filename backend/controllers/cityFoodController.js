const cityFoods = {
  "biryani": {
    title: "Chennai Style Biryani", city: "Chennai", cuisine: "Tamil Nadu", cookingTime: 60,
    image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&fm=jpg&q=85&w=1400",
    description: "A fragrant, spicy rice dish inspired by Chennai's famous biryani culture.",
    ingredients: ["Basmati rice", "Chicken or vegetables", "Onion", "Tomato", "Ginger garlic paste", "Biryani masala", "Mint and coriander"],
    instructions: ["Marinate the chicken or prepare vegetables with spices.", "Saute onion, tomato and ginger garlic paste.", "Add spices and the main ingredient, then cook until tender.", "Add soaked rice and measured water.", "Cover and cook until the rice is fluffy. Rest for 10 minutes and serve hot."]
  },
  "idli": {
    title: "Soft South Indian Idli", city: "Chennai", cuisine: "Tamil Nadu", cookingTime: 30,
    image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/IDli.jpg",
    description: "Soft steamed rice cakes, a classic breakfast loved across Chennai.",
    ingredients: ["Idli rice", "Urad dal", "Fenugreek seeds", "Salt", "Water"],
    instructions: ["Soak rice and urad dal separately for 4–6 hours.", "Grind them into a smooth batter and mix with salt.", "Ferment the batter overnight in a warm place.", "Pour into greased idli moulds.", "Steam for 10–12 minutes and serve with chutney or sambar."]
  },
  "dosa": {
    title: "Crispy South Indian Dosa", city: "Chennai", cuisine: "Tamil Nadu", cookingTime: 25,
    image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/MASALA%20DOSA.jpg",
    description: "Golden, crispy dosa served with chutney and sambar.",
    ingredients: ["Dosa batter", "Oil or ghee", "Salt"],
    instructions: ["Heat a flat pan until hot.", "Pour a ladle of batter and spread it in a thin circle.", "Drizzle a little oil around the edges.", "Cook until crisp and golden.", "Fold and serve immediately with chutney and sambar."]
  },
  "pongal": {
    title: "Ven Pongal", city: "Chennai", cuisine: "Tamil Nadu", cookingTime: 35,
    image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Pongal%20Dish.JPG",
    description: "Comforting rice and lentil Pongal flavoured with pepper, cumin and ghee.",
    ingredients: ["Raw rice", "Moong dal", "Ghee", "Black pepper", "Cumin", "Ginger", "Cashews", "Salt"],
    instructions: ["Dry roast the moong dal lightly.", "Cook rice and dal together until soft.", "Heat ghee and temper pepper, cumin, ginger and cashews.", "Mix the tempering into the cooked rice and dal.", "Adjust salt and serve hot."]
  },
  "jigarthanda": {
    title: "Madurai Jigarthanda", city: "Madurai", cuisine: "Tamil Nadu", cookingTime: 20,
    image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Jigarthanda.JPG",
    description: "A chilled Madurai-style summer drink made with milk and refreshing sweet toppings.",
    ingredients: ["Chilled milk", "Nannari syrup", "Basil seeds", "Ice cream", "Sugar"],
    instructions: ["Soak basil seeds until they swell.", "Chill sweetened milk.", "Add nannari syrup to a tall glass.", "Add basil seeds and chilled milk.", "Top with a scoop of ice cream and serve cold."]
  },
  "parotta": {
    title: "Madurai Street-Style Parotta", city: "Madurai", cuisine: "Tamil Nadu", cookingTime: 45,
    image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/An%20image%20of%20Parotta.jpg",
    description: "Layered, flaky parotta inspired by the lively food streets of Madurai.",
    ingredients: ["Maida", "Water", "Salt", "Oil", "Egg optional"],
    instructions: ["Make a soft dough with flour, salt and water.", "Rest the dough with oil for at least 30 minutes.", "Stretch each portion very thin and fold into layers.", "Flatten gently and cook on a hot tawa with oil.", "Beat and fluff the cooked parotta before serving."]
  },
  "thanjavur meals": {
    title: "Traditional Thanjavur Meals", city: "Thanjavur", cuisine: "Tamil Nadu", cookingTime: 50,
    image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/South%20Indian%20Meal.jpg",
    description: "A festive-style Tamil meal featuring rice, sambar, rasam, vegetables and sides.",
    ingredients: ["Steamed rice", "Sambar", "Rasam", "Vegetable poriyal", "Curd", "Pickle", "Papad"],
    instructions: ["Cook fresh rice until soft.", "Prepare sambar and rasam with traditional spices.", "Make one or two seasonal vegetable sides.", "Arrange rice and sides on a banana leaf.", "Finish with curd and pickle."]
  },
  "kumbakonam degree coffee": {
    title: "Kumbakonam Degree Coffee", city: "Thanjavur", cuisine: "Tamil Nadu", cookingTime: 10,
    image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Kumbakonam%20Degree%20Coffee.jpg",
    description: "Strong South Indian filter coffee with rich decoction and frothy milk.",
    ingredients: ["Filter coffee powder", "Hot water", "Milk", "Sugar"],
    instructions: ["Prepare a strong coffee decoction using a South Indian filter.", "Boil and froth the milk.", "Mix decoction, hot milk and sugar to taste.", "Pour between tumbler and davara to create a frothy top.", "Serve hot."]
  },
  "kothu parotta": {
    title: "Coimbatore Kothu Parotta", city: "Coimbatore", cuisine: "Tamil Nadu", cookingTime: 30,
    image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Kothu%20Parotta.jpg",
    description: "Chopped parotta tossed with vegetables, spices and a flavorful masala.",
    ingredients: ["Parotta", "Onion", "Tomato", "Green chilli", "Egg or vegetables", "Masala", "Coriander"],
    instructions: ["Chop cooked parotta into small pieces.", "Saute onion, tomato and green chilli.", "Add masala and egg or vegetables if using.", "Add chopped parotta and toss vigorously on high heat.", "Finish with coriander and serve hot."]
  },
  "south indian meals": {
    title: "Coimbatore South Indian Meals", city: "Coimbatore", cuisine: "Tamil Nadu", cookingTime: 45,
    image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/South%20indian%20meal%202025.jpg",
    description: "A wholesome South Indian meal with rice, curry, sambar, rasam and curd.",
    ingredients: ["Rice", "Sambar", "Rasam", "Vegetable curry", "Poriyal", "Curd", "Pickle"],
    instructions: ["Cook rice and prepare sambar.", "Make rasam and a vegetable side.", "Serve rice with the sides and curry.", "Add pickle and papad if desired.", "Finish with curd and serve warm."]
  }
};

export const getCityFood = (req, res) => {
  const key = decodeURIComponent(req.params.food).trim().toLowerCase();
  const food = cityFoods[key];
  if (!food) return res.status(404).json({ message: "City food not found" });
  res.json({ _id: `city_${key.replace(/\s+/g, "_")}`, source: "city", ...food });
};
