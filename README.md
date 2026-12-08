# ZAVANO – Marketplace E-commerce Cameroun

**Trouve. Commande. Reçois.**

Marketplace full-stack pour la vente de chaussures, vêtements et accessoires au Cameroun.

## Structure du projet

```text
zavano/
├── app/
│   ├── page.jsx              # Accueil
│   ├── catalogue/page.jsx    # Catalogue produits
│   ├── compte/page.jsx       # Dashboard Client
│   ├── vendeur/page.jsx      # Dashboard Vendeur
│   ├── admin/page.jsx        # Dashboard Admin
│   └── layout.jsx            # Layout principal
├── components/
│   ├── layout/               # Header, Footer
│   └── LiveTrackingMap.jsx   # Suivi GPS temps réel
├── lib/
│   └── socket.js             # Client Socket.io
├── server/
│   └── socket-server.js      # Serveur GPS WebSocket
├── styles/
│   └── globals.css
├── pages/                    # Pages legacy (suivi, simulation)
└── ...
```

## Pages principales

| Route | Description |
| ------ | ----------- |
| `/` | Page d'accueil (hero, catégories, offres, boutiques) |
| `/catalogue` | Catalogue avec filtres |
| `/compte` | Dashboard Client (commandes, adresses, suivi, Z-Points) |
| `/vendeur` | Dashboard Vendeur (ventes, commandes, finances, performance) |
| `/admin` | Dashboard Admin (stats globales, carte live, top vendeurs) |
| `/suivi` | Suivi GPS en temps réel |

## Lancement

```bash
# Installer les dépendances
npm install

# Copier les variables d'environnement puis renseigner MONGODB_URI et JWT_SECRET
cp .env.example .env.local

# Peupler la base avec un vendeur de démo + les produits du catalogue
npm run seed

# Lancer le frontend
npm run dev

# Lancer le serveur GPS (terminal séparé)
npm run socket
```

Compte vendeur de démo créé par `npm run seed` : `vendeur-demo@zavano.cm` / `motdepasse123`.

Ouvrir [http://localhost:3000](http://localhost:3000)

## Stack

- **Frontend** : Next.js 14 + React 18 + Tailwind CSS
- **Temps réel** : Socket.io + Mapbox
- **UI** : Dark theme + violet (#8B5CF6)
- **Devise** : FCFA
- **Localisation** : Yaoundé / Douala (Cameroun)

## Fonctionnalités incluses

- [x] Page d'accueil complète
- [x] Catalogue avec filtres (branché sur l'API MongoDB)
- [x] Dashboard Client, Vendeur, Admin
- [x] Suivi GPS temps réel (Redis optionnel, connexion socket authentifiée par JWT)
- [x] Authentification (inscription/connexion/déconnexion, JWT en cookie httpOnly, rôles client/vendeur/admin, routes protégées par middleware)
- [x] API produits (liste avec filtres/tri/pagination, création/modification/suppression réservées au vendeur propriétaire ou à l'admin)
- [x] Panier (ajout/suppression/quantités, persistant en localStorage)
- [x] Commandes : validation des quantités et réservation atomique du stock; le stock réservé est restauré si la commande ne peut pas être créée
- [x] Fiche produit détaillée (`/produit/[id]`)
- [x] Checkout (adresse de livraison, choix MTN MoMo / Orange Money, récapitulatif)
- [x] Paiement Mobile Money (intégration CinetPay, simulation réservée au développement sans compte marchand configuré)
- [x] Toutes les pages précédemment mortes : `/compte/commandes`, `/compte/paiement`, `/admin/commandes`, `/admin/paiements`, `/admin/vendeurs`, `/admin/logs`, `/vendeur/produits`, `/vendeur/commandes`, `/devenir-vendeur`, `/boutiques`, `/a-propos`, `/aide`, `/contact`, `/conditions`, `/confidentialite`, `/retours`
- [x] Composants réutilisables (`components/ui/`, `components/dashboard/`)
- [x] Journal d'événements (`/admin/logs`)
- [x] Tests unitaires (Vitest) + pipeline CI (GitHub Actions)
- [ ] App mobile livreur (projet séparé, React Native)
- [ ] Vraies photos produits (emoji-placeholders en attendant l'upload ou tes propres photos)

## Pour aller en production

1. **Base de données** : renseigner `MONGODB_URI` (MongoDB Atlas recommandé)
2. **Paiement réel** : créer un compte [CinetPay](https://cinetpay.com), renseigner `CINETPAY_API_KEY` / `CINETPAY_SITE_ID` — en production, le paiement est refusé tant que ces identifiants ne sont pas configurés ; la simulation est réservée au développement
3. **GPS à l'échelle** : renseigner `REDIS_URL` pour que les positions survivent aux redémarrages et fonctionnent avec plusieurs instances du serveur socket
4. **Photos produits** : remplacer les emoji par de vraies images (upload à ajouter, ou Cloudinary déjà listé dans `next.config.js`)

## Tests & CI

```bash
npm test          # tests unitaires (Vitest)
npm run lint       # lint Next.js
```

Le pipeline `.github/workflows/ci.yml` lance lint + tests + build à chaque push/PR sur `main`.

## Design

Thème sombre professionnel inspiré des maquettes fournies :

- Background : `#0f0f1a`
- Cards : `#1a1a2e`
- Accent : `#8b5cf6` (violet)
- Typographie : Inter

---

**ZAVANO** – Made in Cameroun 🇨🇲
