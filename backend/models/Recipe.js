import mongoose from "mongoose";

const recipeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    image: { type: String, default: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900" },
    category: { type: String, default: "Main Course" },
    cuisine: { type: String, default: "Indian" },
    difficulty: { type: String, enum: ["Easy", "Medium", "Hard"], default: "Easy" },
    cookingTime: { type: Number, default: 30 },
    ingredients: [{ type: String }],
    instructions: [{ type: String }],
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null }
  },
  { timestamps: true }
);

export default mongoose.model("Recipe", recipeSchema);
