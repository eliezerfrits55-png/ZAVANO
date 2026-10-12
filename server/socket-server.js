/**
 * Serveur Socket.io pour le suivi GPS en temps réel ZAVANO
 * À lancer séparément : node server/socket-server.js
 * ou intégrer dans votre serveur Express/Next.js custom server
 */

const { createServer } = require("http");
const { Server } = require("socket.io");
const express = require("express");
const jwt = require("jsonwebtoken");
require("dotenv").config({ path: ".env.local" });

const JWT_SECRET =
  process.env.JWT_SECRET ||
  (process.env.NODE_ENV === "production" ? null : "dev-secret-change-me");
if (!JWT_SECRET) {
  throw new Error("JWT_SECRET est requis en production.");
}

const app = express();
const httpServer = createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: ["http://localhost:3000", "https://zavano.cm"],
    methods: ["GET", "POST"],
  },
});

// ========== Stockage des positions ==========
// En dev (sans REDIS_URL) : Map en mémoire, comme avant.
// En prod (REDIS_URL renseignée) : Redis, pour survivre aux redémarrages
// et fonctionner correctement si le serveur socket tourne sur plusieurs instances.
let store;
// En développement, utiliser la mémoire évite de bloquer le suivi si Redis
// n'est pas installé localement. Redis reste utilisé en production.
if (process.env.REDIS_URL && process.env.NODE_ENV === "production") {
  const Redis = require("ioredis");
  const redis = new Redis(process.env.REDIS_URL);
  store = {
    async set(orderId, data) {
      await redis.set(`order:${orderId}`, JSON.stringify(data), "EX", 60 * 60 * 6); // expire après 6h
    },
    async get(orderId) {
      const raw = await redis.get(`order:${orderId}`);
      return raw ? JSON.parse(raw) : null;
    },
  };
  console.log("📡 Positions GPS stockées dans Redis:", process.env.REDIS_URL);
} else {
  const memory = new Map();
  store = {
    async set(orderId, data) { memory.set(orderId, data); },
    async get(orderId) { return memory.get(orderId) || null; },
  };
  console.log("⚠️  REDIS_URL non défini — positions GPS stockées en mémoire (perdues au redémarrage).");
}

// ========== Authentification JWT sur la connexion socket ==========
// Le client doit se connecter avec `query: { orderId, token }` où `token`
// est le cookie zavano_token décodé côté client (voir lib/socket.js).
io.use((socket, next) => {
  const { token } = socket.handshake.query;
  if (typeof token !== "string") {
    return next(new Error("Authentification requise pour le suivi GPS."));
  }
  try {
    const user = jwt.verify(token, JWT_SECRET);
    if (!user.orderId) {
      return next(new Error("Jeton sans accès à une commande."));
    }
    socket.user = user;
    next();
  } catch {
    next(new Error("Token invalide ou expiré."));
  }
});

io.on("connection", (socket) => {
  const { orderId, role } = socket.user;

  console.log(`[Socket] Connexion: ${socket.user.role} (${socket.user.email}) - Order: ${orderId}`);

  if (orderId) {
    socket.join(`order:${orderId}`);
  }

  // ========== LIVREUR envoie sa position ==========
  socket.on("livreurLocation", async (data) => {
    // Seul un livreur (ou un admin, pour les tests) peut émettre une position
    if (socket.user.role !== "livreur" && socket.user.role !== "admin") return;

    const { lat, lng, heading = 0, speed = 0 } = data || {};
    if (
      !Number.isFinite(lat) ||
      !Number.isFinite(lng) ||
      lat < -90 ||
      lat > 90 ||
      lng < -180 ||
      lng > 180
    ) {
      return;
    }

    // Calcul simple d'ETA (à remplacer par Mapbox Directions API en prod)
    const distanceKm = calculateDistance(lat, lng, 3.8667, 11.5167);
    const etaMinutes = Math.round((distanceKm / 25) * 60); // 25 km/h moyenne
    const etaText = formatETA(etaMinutes);

    const payload = {
      lat,
      lng,
      heading,
      speed,
      distance: `${distanceKm.toFixed(1)} km`,
      eta: etaText,
      timestamp: Date.now(),
    };

    // Sauvegarder (Map en mémoire ou Redis selon la config)
    const previous = await store.get(orderId);
    await store.set(orderId, { ...previous, lastLocation: payload, updatedAt: Date.now() });

    // Diffuser aux clients de cette commande + admins
    io.to(`order:${orderId}`).emit("locationUpdate", payload);
    io.to("admins").emit("adminLocationUpdate", { orderId, ...payload });
  });

  // ========== Changement de statut commande ==========
  socket.on("updateOrderStatus", (data) => {
    if (!["admin", "vendeur", "livreur"].includes(socket.user.role)) return;
    const { status } = data || {};
    if (
      !["en_attente", "confirmee", "en_preparation", "en_livraison", "livree", "annulee"].includes(
        status
      )
    ) {
      return;
    }
    io.to(`order:${orderId}`).emit("orderStatusUpdate", { status, timestamp: Date.now() });
  });

  // ========== Admin rejoint la room globale ==========
  if (socket.user.role === "admin") {
    socket.join("admins");
  }

  socket.on("disconnect", () => {
    console.log(`[Socket] Déconnexion: ${socket.id}`);
  });
});

// Helpers
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function formatETA(minutes) {
  const now = new Date();
  now.setMinutes(now.getMinutes() + minutes);
  const h = now.getHours().toString().padStart(2, "0");
  const m = now.getMinutes().toString().padStart(2, "0");
  const end = new Date(now.getTime() + 20 * 60000); // +20 min fenêtre
  const h2 = end.getHours().toString().padStart(2, "0");
  const m2 = end.getMinutes().toString().padStart(2, "0");
  return `${h}h${m} - ${h2}h${m2}`;
}

const PORT = process.env.SOCKET_PORT || 3001;
httpServer.listen(PORT, () => {
  console.log(`🚀 ZAVANO GPS Socket Server running on port ${PORT}`);
});

module.exports = { io };
