import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    nom: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    telephone: { type: String, trim: true },
    password: { type: String, required: true, select: false },
    preferences: {
      orderEmails: { type: Boolean, default: true },
      orderSms: { type: Boolean, default: true },
      offerEmails: { type: Boolean, default: false },
    },
    adresses: [
      {
        type: { type: String, trim: true, required: true },
        adresse: { type: String, trim: true, required: true },
        telephone: { type: String, trim: true, required: true },
        principale: { type: Boolean, default: false },
      },
    ],
    referralCode: { type: String, unique: true, sparse: true, trim: true, uppercase: true },
    referredBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    role: {
      type: String,
      enum: ["client", "vendeur", "livreur", "admin"],
      default: "client",
    },
    boutique: { type: String, trim: true }, // nom de la boutique, si role = vendeur
    vehicule: { type: String, enum: ["moto", "voiture", "tricycle"], default: "moto" }, // si role = livreur
    disponible: { type: Boolean, default: true }, // si role = livreur : en ligne / hors ligne
  },
  { timestamps: true }
);

if (mongoose.models.User && (!mongoose.models.User.schema.path("referralCode") || !mongoose.models.User.schema.path("adresses"))) {
  delete mongoose.models.User;
}

export default mongoose.models.User || mongoose.model("User", UserSchema);
