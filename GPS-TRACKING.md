# 🛵 Suivi GPS en Temps Réel – ZAVANO

## Vue d’ensemble

Le système de suivi GPS permet au client de voir **en direct** la position de son livreur sur une carte sombre (style maquette), avec :

- Position mise à jour toutes les 5-8 secondes
- Route recalculée dynamiquement
- ETA et distance restante
- Statut de la commande en live
- Notifications quand le livreur approche

---

## Architecture

```
[App Mobile Livreur]
        │
        │  GPS (Geolocation API) toutes les 5s
        ▼
[Socket.io Server]  ←── Redis (positions)
        │
        │  WebSocket
        ▼
[Client Web / App]  →  Mapbox GL JS (carte + marqueur animé)
```

---

## Fichiers créés

| Fichier | Rôle |
|---------|------|
| `lib/socket.js` | Connexion client Socket.io |
| `components/LiveTrackingMap.jsx` | Composant carte + overlay (style maquette) |
| `pages/suivi-commande.jsx` | Page client de suivi |
| `pages/livreur-simulation.jsx` | Page de test / simulation livreur |
| `server/socket-server.js` | Serveur WebSocket |

---

## Installation & Lancement

### 1. Dépendances

```bash
npm install mapbox-gl socket.io socket.io-client
```

### 2. Variables d’environnement

```env
NEXT_PUBLIC_MAPBOX_TOKEN=pk.eyJ1...votre_token
NEXT_PUBLIC_SOCKET_URL=http://localhost:3001
SOCKET_PORT=3001
```

### 3. Lancer le serveur Socket

```bash
node server/socket-server.js
```

### 4. Lancer Next.js

```bash
npm run dev
```

### 5. Tester

1. Ouvrir `/livreur-simulation` → cliquer « Simuler un déplacement »
2. Ouvrir `/suivi-commande` dans un autre onglet → la carte se met à jour en live

---

## Intégration production

### Côté Livreur (App React Native / Flutter)

```js
// Exemple React Native
import Geolocation from '@react-native-community/geolocation';
import io from 'socket.io-client';

const socket = io('https://api.zavano.cm', {
  query: { role: 'livreur', orderId: currentOrder.id }
});

Geolocation.watchPosition(
  (pos) => {
    socket.emit('livreurLocation', {
      orderId: currentOrder.id,
      lat: pos.coords.latitude,
      lng: pos.coords.longitude,
      speed: pos.coords.speed,
      heading: pos.coords.heading,
      destLat: order.destination.lat,
      destLng: order.destination.lng,
    });
  },
  null,
  { enableHighAccuracy: true, distanceFilter: 15 } // envoie si > 15m
);
```

### Optimisations recommandées

- **Redis** pour stocker les positions (au lieu de Map en mémoire)
- **Mapbox Directions API** pour un vrai calcul d’itinéraire + ETA
- **Clustering** des livreurs côté admin
- **Geofencing** : notification automatique quand le livreur entre dans un rayon de 800m
- **Battery optimization** côté mobile (intervalle adaptatif)

---

## Sécurité

- Authentification JWT sur le socket
- Vérification que le livreur est bien assigné à la commande
- Rate limiting sur les événements `livreurLocation`
- HTTPS + WSS uniquement en production

---

## Prochaines étapes possibles

1. Page Admin avec carte live de **tous** les livreurs
2. Historique de trajet (polyline sauvegardée)
3. Chat en direct client ↔ livreur
4. Preuve de livraison (photo + signature)

---

**ZAVANO** – Trouve. Commande. Reçois. 🚀
