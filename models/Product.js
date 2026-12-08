import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
  {
    nom: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    marque: { type: String, default: "Local", trim: true },
    prix: { type: Number, required: true, min: 0 },
    ancienPrix: { type: Number, default: null },
    discount: { type: Number, default: 0 }, // %
    categorie: {
      type: String,
      required: true,
      enum: [
        "Sneakers",
        "Chaussures",
        "Sandales",
        "Vêtements",
        "Accessoires",
        "Sacs",
      ],
    },
    genre: {
      type: String,
      enum: ["Homme", "Femme", "Unisexe"],
      default: "Unisexe",
    },
    image: { type: String, default: "👟" }, // emoji placeholder tant qu'il n'y a pas d'upload d'images
    images: [{ type: String }],
    stock: {
      type: Number,
      default: 0,
      min: 0,
      validate: {
        validator: Number.isInteger,
        message: "Le stock doit être un nombre entier.",
      },
    },
    note: { type: Number, default: 0 },
    avis: { type: Number, default: 0 },
    vendeurId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

ProductSchema.index({ nom: "text", marque: "text", categorie: "text" });

export default mongoose.models.Product ||
  mongoose.model("Product", ProductSchema);
