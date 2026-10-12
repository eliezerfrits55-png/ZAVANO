import mongoose from "mongoose";

const OrderItemSchema = new mongoose.Schema(
  {
    produitId: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    vendeurId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    nom: String,
    prix: Number,
    quantite: Number,
  },
  { _id: false }
);

const OrderSchema = new mongoose.Schema(
  {
    clientId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    items: [OrderItemSchema],
    adresseLivraison: {
      nom: String,
      telephone: String,
      ville: { type: String, default: "Yaoundé" },
      quartier: String,
      details: String,
    },
    montantProduits: { type: Number, required: true },
    fraisLivraison: { type: Number, default: 1500 },
    montantTotal: { type: Number, required: true },
    modePaiement: { type: String, enum: ["mtn_momo", "orange_money"], required: true },
    statutPaiement: {
      type: String,
      enum: ["en_attente", "paye", "echoue"],
      default: "en_attente",
    },
    referencePaiement: { type: String },
    livreurId: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    deliveryCodeHash: { type: String, select: false },
    // Conservé uniquement côté serveur pour pouvoir envoyer le reçu après paiement.
    deliveryCode: { type: String, select: false },
    deliveryDate: { type: Date },
    deliveryTime: { type: String },
    receiptSentAt: { type: Date, default: null },
    deliveredAt: { type: Date, default: null },
    statut: {
      type: String,
      enum: ["en_attente", "confirmee", "en_preparation", "en_livraison", "livree", "annulee"],
      default: "en_attente",
    },
  },
  { timestamps: true }
);

export default mongoose.models.Order || mongoose.model("Order", OrderSchema);
