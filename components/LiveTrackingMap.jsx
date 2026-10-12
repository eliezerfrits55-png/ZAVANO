"use client";

import { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { initiateSocket, subscribeToLocation, subscribeToStatus, disconnectSocket } from "../lib/socket";

// Remplacez par votre token Mapbox
mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || "pk.eyJ1IjoiemF2YW5vIiwiYSI6ImNsb...";
const DEFAULT_POSITION = { lat: 3.848, lng: 11.5021 };

export default function LiveTrackingMap({ orderId, deliveryPerson, initialPosition, destination }) {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const markerRef = useRef(null);
  const routeLayerId = "route";
  const startingLat = initialPosition?.lat ?? DEFAULT_POSITION.lat;
  const startingLng = initialPosition?.lng ?? DEFAULT_POSITION.lng;

  const [location, setLocation] = useState(initialPosition || DEFAULT_POSITION);
  const [status, setStatus] = useState("En livraison");
  const [eta, setEta] = useState("16h30 - 17h00");
  const [distance, setDistance] = useState("2.4 km");
  const [speed, setSpeed] = useState(0);

  useEffect(() => {
    if (map.current) return; // initialize map only once

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/dark-v11", // thème sombre comme vos maquettes
      center: [startingLng, startingLat],
      zoom: 14,
      attributionControl: false,
    });

    // Contrôles
    map.current.addControl(new mapboxgl.NavigationControl(), "top-right");

    // Marqueur destination (client)
    new mapboxgl.Marker({ color: "#8B5CF6" })
      .setLngLat([destination.lng, destination.lat])
      .setPopup(new mapboxgl.Popup().setHTML("<strong>Votre adresse</strong>"))
      .addTo(map.current);

    // Marqueur livreur (initial)
    const el = document.createElement("div");
    el.className = "livreur-marker";
    el.innerHTML = `
      <div style="
        background: #8B5CF6;
        width: 42px;
        height: 42px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 0 20px rgba(139, 92, 246, 0.6);
        border: 3px solid white;
      ">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
          <path d="M5 11l1.5-4.5h11L19 11M5 11v6h2v-2h10v2h2v-6M5 11h14M7 16h2M15 16h2"/>
        </svg>
      </div>
    `;

    markerRef.current = new mapboxgl.Marker(el)
      .setLngLat([startingLng, startingLat])
      .addTo(map.current);

    // Connexion Socket (asynchrone : on récupère d'abord un token via l'API)
    let annule = false;

    (async () => {
      try {
        await initiateSocket(orderId);
        if (annule) return; // le composant a été démonté pendant l'attente

        subscribeToLocation((data) => {
          const { lat, lng, heading, speed: currentSpeed, eta: newEta, distance: newDistance } = data;

          setLocation({ lat, lng });
          setSpeed(currentSpeed || 0);
          if (newEta) setEta(newEta);
          if (newDistance) setDistance(newDistance);

          // Animation fluide du marqueur
          if (markerRef.current) {
            markerRef.current.setLngLat([lng, lat]);
          }

          // Recentrer la carte légèrement
          map.current.easeTo({
            center: [lng, lat],
            duration: 1000,
          });

          // Mettre à jour la route
          updateRoute([lng, lat], [destination.lng, destination.lat]);
        });

        subscribeToStatus((data) => {
          setStatus(data.status);
        });
      } catch (err) {
        console.error("Suivi GPS indisponible:", err.message);
      }
    })();

    return () => {
      annule = true;
      disconnectSocket();
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, [orderId, startingLat, startingLng, destination.lat, destination.lng]);

  // Fonction pour dessiner / mettre à jour la route
  const updateRoute = async (start, end) => {
    if (!map.current) return;

    try {
      const query = await fetch(
        `https://api.mapbox.com/directions/v5/mapbox/driving/${start[0]},${start[1]};${end[0]},${end[1]}?geometries=geojson&access_token=${mapboxgl.accessToken}`
      );
      const json = await query.json();
      const data = json.routes[0];
      const route = data.geometry.coordinates;

      const geojson = {
        type: "Feature",
        properties: {},
        geometry: {
          type: "LineString",
          coordinates: route,
        },
      };

      if (map.current.getSource("route")) {
        map.current.getSource("route").setData(geojson);
      } else {
        map.current.addLayer({
          id: "route",
          type: "line",
          source: {
            type: "geojson",
            data: geojson,
          },
          layout: {
            "line-join": "round",
            "line-cap": "round",
          },
          paint: {
            "line-color": "#8B5CF6",
            "line-width": 5,
            "line-opacity": 0.85,
          },
        });
      }
    } catch (err) {
      console.error("Erreur route:", err);
    }
  };

  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden border border-purple-900/40">
      {/* Carte */}
      <div ref={mapContainer} className="w-full h-[420px]" />

      {/* Overlay informations (style maquette) */}
      <div className="absolute top-4 left-4 right-4 flex flex-col gap-3 pointer-events-none">
        {/* Carte livreur */}
        <div className="bg-[#1a1a2e]/95 backdrop-blur-md rounded-xl p-4 border border-purple-800/50 shadow-xl pointer-events-auto max-w-sm">
          <div className="flex items-center gap-3">
            <img
              src={deliveryPerson?.avatar || "/default-avatar.png"}
              alt={`Photo de ${deliveryPerson?.name || "Daniel O., livreur"}`}
              className="w-12 h-12 rounded-full object-cover border-2 border-purple-500"
            />
            <div className="flex-1">
              <p className="text-white font-semibold text-sm">
                Livreur : {deliveryPerson?.name || "Daniel O."}
              </p>
              <div className="flex items-center gap-1 text-xs text-gray-300">
                <span className="text-yellow-400">★</span>
                <span>{deliveryPerson?.rating || "4.9"} ({deliveryPerson?.reviews || 128})</span>
              </div>
            </div>
            <span className="bg-purple-600 text-white text-xs font-medium px-3 py-1 rounded-full">
              {status}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom info bar */}
      <div className="absolute bottom-4 left-4 right-4">
        <div className="bg-[#1a1a2e]/95 backdrop-blur-md rounded-xl p-4 border border-purple-800/50 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-xs">Arrivée estimée</p>
              <p className="text-white font-bold text-lg">{eta}</p>
            </div>
            <div className="text-right">
              <p className="text-gray-400 text-xs">Distance restante</p>
              <p className="text-purple-400 font-bold text-lg">{distance}</p>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-2 text-sm text-gray-300">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span>Votre livreur est à {distance} de votre adresse</span>
          </div>

          <button className="mt-3 w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-2.5 rounded-lg transition flex items-center justify-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
            </svg>
            Voir sur la carte complète
          </button>
        </div>
      </div>
    </div>
  );
}
