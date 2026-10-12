/**
 * Peuple la base MongoDB avec un vendeur de démo et les produits
 * (repris du catalogue mocké) pour pouvoir tester l'API sans tout
 * recréer à la main.
 *
 * Usage : npm run seed
 */
require("dotenv").config({ path: ".env.local" });
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const UserSchema = new mongoose.Schema(
  {
    nom: String,
    email: { type: String, unique: true },
    telephone: String,
    password: String,
    role: String,
    boutique: String,
  },
  { timestamps: true }
);

const ProductSchema = new mongoose.Schema(
  {
    nom: String,
    description: String,
    marque: String,
    prix: Number,
    ancienPrix: Number,
    discount: Number,
    categorie: String,
    genre: String,
    image: String,
    stock: Number,
    note: Number,
    avis: Number,
    vendeurId: mongoose.Schema.Types.ObjectId,
  },
  { timestamps: true }
);

const User = mongoose.models.User || mongoose.model("User", UserSchema);
const Product = mongoose.models.Product || mongoose.model("Product", ProductSchema);

const produitsMock = [
  { nom: "Nike Air Force 1 '07", marque: "Nike", prix: 25000, ancienPrix: 29500, discount: 15, note: 4.8, avis: 124, image: "👟", categorie: "Sneakers", genre: "Homme" },
  { nom: "Adidas Ultraboost 22", marque: "Adidas", prix: 40000, ancienPrix: 50000, discount: 20, note: 4.7, avis: 98, image: "👟", categorie: "Sneakers", genre: "Homme" },
  { nom: "New Balance 530", marque: "New Balance", prix: 30000, ancienPrix: 33500, discount: 10, note: 4.6, avis: 76, image: "👟", categorie: "Sneakers", genre: "Unisexe" },
  { nom: "Puma RS-X Reinvent", marque: "Puma", prix: 28000, ancienPrix: 34000, discount: 18, note: 4.7, avis: 90, image: "👟", categorie: "Sneakers", genre: "Homme" },
  { nom: "Mocassin Cuir Premium", marque: "Local", prix: 22000, ancienPrix: 26000, discount: 15, note: 4.5, avis: 63, image: "👞", categorie: "Chaussures", genre: "Homme" },
  { nom: "Escarpin Élégance", marque: "Local", prix: 18000, ancienPrix: 24000, discount: 25, note: 4.6, avis: 45, image: "👠", categorie: "Chaussures", genre: "Femme" },
  { nom: "Converse Chuck 70", marque: "Converse", prix: 22000, discount: 0, note: 4.8, avis: 112, image: "👟", categorie: "Sneakers", genre: "Unisexe" },
  { nom: "Balenciaga Track", marque: "Balenciaga", prix: 85000, ancienPrix: 95000, discount: 10, note: 4.9, avis: 34, image: "👟", categorie: "Sneakers", genre: "Homme" },
  { nom: "Sandales Cuir", marque: "Local", prix: 15000, ancienPrix: 18000, discount: 17, note: 4.4, avis: 56, image: "🩴", categorie: "Sandales", genre: "Homme" },
  { nom: "Hoodie Essentials", marque: "Local", prix: 18000, discount: 0, note: 4.5, avis: 89, image: "👕", categorie: "Vêtements", genre: "Unisexe" },
  { nom: "Casquette Premium", marque: "Local", prix: 8000, ancienPrix: 10000, discount: 20, note: 4.3, avis: 41, image: "🧢", categorie: "Accessoires", genre: "Unisexe" },
  { nom: "Sac à dos Urban Pro", marque: "UrbanBags", prix: 28000, discount: 0, note: 4.7, avis: 67, image: "🎒", categorie: "Sacs", genre: "Unisexe" },
];

async function main() {
  if (!process.env.MONGODB_URI) {
    console.error("❌ MONGODB_URI manquant — copie .env.example en .env.local et renseigne-le.");
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGODB_URI);
  console.log("✅ Connecté à MongoDB");

  let vendeur = await User.findOne({ email: "vendeur-demo@zavano.cm" });
  if (!vendeur) {
    vendeur = await User.create({
      nom: "SneakStyle Boutique",
      email: "vendeur-demo@zavano.cm",
      telephone: "699000000",
      password: await bcrypt.hash("motdepasse123", 10),
      role: "vendeur",
      boutique: "SneakStyle",
    });
    console.log("✅ Vendeur de démo créé (email: vendeur-demo@zavano.cm / mdp: motdepasse123)");
  } else {
    console.log("ℹ️  Vendeur de démo déjà présent");
  }

  await Product.deleteMany({ vendeurId: vendeur._id });
  const produits = produitsMock.map((p) => ({ ...p, vendeurId: vendeur._id, stock: 50 }));
  await Product.insertMany(produits);
  console.log(`✅ ${produits.length} produits insérés`);

  await mongoose.disconnect();
  console.log("🌱 Seed terminé.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
