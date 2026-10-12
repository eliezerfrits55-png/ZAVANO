require("dotenv").config({ path: ".env.local" });
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const UserSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  telephone: String,
  password: { type: String, required: true },
  role: { type: String, required: true },
});

const User = mongoose.models.User || mongoose.model("User", UserSchema);

async function main() {
  const email = String(process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  const password = String(process.env.ADMIN_PASSWORD || "");
  const nom = String(process.env.ADMIN_NAME || "Administrateur ZAVANO").trim();
  const telephone = String(process.env.ADMIN_PHONE || "").trim();

  if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI est requis.");
  if (!email || !password || !telephone) {
    throw new Error("ADMIN_EMAIL, ADMIN_PASSWORD et ADMIN_PHONE sont requis dans .env.local.");
  }
  if (password.length < 8) throw new Error("ADMIN_PASSWORD doit contenir au moins 8 caractères.");

  await mongoose.connect(process.env.MONGODB_URI);
  const existing = await User.findOne({ email });
  if (existing && existing.role !== "admin") {
    throw new Error("Cet e-mail appartient déjà à un compte qui n'est pas administrateur.");
  }

  if (existing) {
    existing.nom = nom;
    existing.telephone = telephone;
    existing.password = await bcrypt.hash(password, 12);
    existing.role = "admin";
    await existing.save();
    console.log(`Compte administrateur mis à jour : ${email}`);
  } else {
    await User.create({
      nom,
      email,
      telephone,
      password: await bcrypt.hash(password, 12),
      role: "admin",
    });
    console.log(`Compte administrateur créé : ${email}`);
  }
  await mongoose.disconnect();
}

main().catch(async (error) => {
  console.error(`Erreur création admin : ${error.message}`);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
