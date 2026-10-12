"use client";

/**
 * Page de simulation pour tester le suivi GPS
 * En production, ceci serait l'application mobile du livreur
 * qui envoie automatiquement la position via Geolocation API + Socket
 */

import { useEffect, useState, useRef } from "react";
import { io } from "socket.io-client";

export default function LivreurSimulation() {
  const [connected, setConnected] = useState(false);
  const [position, setPosition] = useState({ lat: 3.8480, lng: 11.5021 });
  const [sending, setSending] = useState(false);
  const [orderId, setOrderId] = useState("ZV-12456");
  const socketRef = useRef(null);
  const watchId = useRef(null);

  useEffect(() => {
    // Connexion Socket
    socketRef.current = io("http://localhost:3001", {
      query: { role: "livreur", orderId },
    });

    socketRef.current.on("connect", () => {
      setConnected(true);
      console.log("Livreur connecté");
    });

    socketRef.current.on("disconnect", () => setConnected(false));

    return () => {
      if (watchId.current) navigator.geolocation.clearWatch(watchId.current);
      socketRef.current?.disconnect();
    };
  }, [orderId]);

  const startSending = () => {
    if (!navigator.geolocation) {
      alert("Géolocalisation non supportée");
      return;
    }

    setSending(true);

    watchId.current = navigator.geolocation.watchPosition(
      (pos) => {
        const { latitude, longitude, speed, heading } = pos.coords;
        const newPos = { lat: latitude, lng: longitude };
        setPosition(newPos);

        // Envoi au serveur
        socketRef.current?.emit("livreurLocation", {
          orderId,
          lat: latitude,
          lng: longitude,
          speed: speed || 0,
          heading: heading || 0,
          destLat: 3.8667,
          destLng: 11.5167,
        });
      },
      (err) => console.error(err),
      {
        enableHighAccuracy: true,
        maximumAge: 3000,
        timeout: 10000,
      }
    );
  };

  const stopSending = () => {
    if (watchId.current) {
      navigator.geolocation.clearWatch(watchId.current);
      watchId.current = null;
    }
    setSending(false);
  };

  // Simulation manuelle (pour tester sans GPS réel)
  const simulateMove = () => {
    const newLat = position.lat + (Math.random() - 0.4) * 0.002;
    const newLng = position.lng + (Math.random() - 0.4) * 0.002;
    setPosition({ lat: newLat, lng: newLng });

    socketRef.current?.emit("livreurLocation", {
      orderId,
      lat: newLat,
      lng: newLng,
      speed: 18 + Math.random() * 10,
      heading: Math.random() * 360,
      destLat: 3.8667,
      destLng: 11.5167,
    });
  };

  return (
    <div className="min-h-screen bg-[#0f0f1a] text-white p-8">
      <div className="max-w-md mx-auto space-y-6">
        <h1 className="text-2xl font-bold text-center">
          🛵 Simulation Livreur ZAVANO
        </h1>

        <div className="bg-[#1a1a2e] rounded-2xl p-6 border border-purple-900/40 space-y-4">
          <div>
            <label className="text-sm text-gray-400">N° Commande</label>
            <input
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              className="w-full mt-1 bg-[#0f0f1a] border border-purple-800 rounded-lg px-4 py-2"
            />
          </div>

          <div className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${connected ? "bg-green-500" : "bg-red-500"}`} />
            <span className="text-sm">{connected ? "Connecté au serveur" : "Déconnecté"}</span>
          </div>

          <div className="text-sm space-y-1">
            <p>Latitude : <span className="text-purple-400">{position.lat.toFixed(6)}</span></p>
            <p>Longitude : <span className="text-purple-400">{position.lng.toFixed(6)}</span></p>
          </div>

          <div className="flex gap-3">
            {!sending ? (
              <button
                onClick={startSending}
                className="flex-1 bg-green-600 hover:bg-green-700 py-3 rounded-xl font-medium"
              >
                Démarrer GPS réel
              </button>
            ) : (
              <button
                onClick={stopSending}
                className="flex-1 bg-red-600 hover:bg-red-700 py-3 rounded-xl font-medium"
              >
                Arrêter GPS
              </button>
            )}
          </div>

          <button
            onClick={simulateMove}
            className="w-full bg-purple-600 hover:bg-purple-700 py-3 rounded-xl font-medium"
          >
            Simuler un déplacement
          </button>
        </div>

        <p className="text-center text-xs text-gray-500">
          Ouvrez /suivi-commande dans un autre onglet pour voir le suivi en live
        </p>
      </div>
    </div>
  );
}