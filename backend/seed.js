import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Recipe from "./models/Recipe.js";

dotenv.config();
await connectDB();

const recipes = [
  {
    title: "Paneer Butter Masala",
    description: "Creamy Indian paneer curry with tomato and butter.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=900",
    category: "Main Course",
    cuisine: "Indian",
    difficulty: "Medium",
    cookingTime: 35,
    ingredients: ["Paneer", "Tomato", "Butter", "Cream", "Onion", "Spices"],
    instructions: ["Prepare tomato gravy.", "Add spices and butter.", "Add paneer and cream.", "Simmer and serve."]
  },
  {
    title: "Vegetable Pasta",
    description: "Quick pasta loaded with colorful vegetables.",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=900",
    category: "Main Course",
    cuisine: "Italian",
    difficulty: "Easy",
    cookingTime: 25,
    ingredients: ["Pasta", "Tomato", "Capsicum", "Onion", "Garlic"],
    instructions: ["Boil pasta.", "Saute vegetables.", "Add sauce.", "Mix pasta and serve."]
  },
  {
    title: "Masala Dosa",
    description: "Crispy South Indian dosa served with potato masala.",
    image: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=900",
    category: "Breakfast",
    cuisine: "Indian",
    difficulty: "Medium",
    cookingTime: 30,
    ingredients: ["Dosa batter", "Potato", "Onion", "Mustard seeds", "Curry leaves"],
    instructions: ["Prepare potato masala.", "Heat dosa pan.", "Spread batter thinly.", "Add masala and fold."]
  },
  {
    title: "Fruit Salad",
    description: "Fresh and healthy mixed fruit bowl.",
    image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=900",
    category: "Healthy",
    cuisine: "International",
    difficulty: "Easy",
    cookingTime: 10,
    ingredients: ["Apple", "Banana", "Orange", "Grapes"],
    instructions: ["Wash fruits.", "Cut into pieces.", "Mix and serve chilled."]
  }
];

await Recipe.deleteMany({});
await Recipe.insertMany(recipes);
console.log("Sample recipes inserted");
process.exit(0);
