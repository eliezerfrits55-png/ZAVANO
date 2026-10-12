// lib/socket.js
// Client-side Socket.io connection for real-time GPS

import { io } from "socket.io-client";

let socket;

// La connexion nécessite un token JWT (le cookie httpOnly n'est pas lisible
// en JS) : on le récupère via /api/auth/socket-token avant de se connecter.
export const initiateSocket = async (orderId) => {
  const res = await fetch(`/api/auth/socket-token?orderId=${encodeURIComponent(orderId)}`);
  if (!res.ok) {
    throw new Error("Connecte-toi pour suivre ta livraison en temps réel.");
  }
  const { token } = await res.json();

  socket = io(process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:3001", {
    transports: ["websocket"],
    query: { token },
  });

  socket.on("connect_error", (err) => {
    console.error("Erreur de connexion au serveur GPS:", err.message);
  });

  console.log("Socket connected for order:", orderId);
  return socket;
};

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

export const subscribeToLocation = (callback) => {
  if (!socket) return;
  socket.on("locationUpdate", (data) => {
    // data = { lat, lng, heading, speed, timestamp, eta, distance }
    callback(data);
  });
};

export const subscribeToStatus = (callback) => {
  if (!socket) return;
  socket.on("orderStatusUpdate", (data) => {
    callback(data);
  });
};

export const emitClientLocation = (lat, lng) => {
  if (socket) {
    socket.emit("clientLocation", { lat, lng });
  }
};