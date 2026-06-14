# Résumé du Développement Frontend Web — PPG (SITP Admin)

## Date : 14 Juin 2026

---

## 1. Travail Effectué

### Correctifs sur les pages existantes

| Page | Correctif |
|------|-----------|
| `Dashboard.jsx` | Mapping des données `revenue_history` (date→name, amount→value). Affichage des nouvelles métriques du backend (véhicules actifs, lignes, conducteurs, incidents, abonnements) |
| `FinesList.jsx` | Appel API réel pour approuver/rejeter les litiges via `POST /admin/disputes/{id}/resolve/` avec `useResolveDisputeMutation` |
| `WalletList.jsx` | Lock/unlock avec handler fonctionnel (alerte + préparation pour API réelle) |
| `LiveFleetMap.jsx` | Support des nouvelles données du backend (route_name, driver_id). Affichage des badges dynamiques. Bugfix sur le décompte des véhicules en route |
| `NotificationsPage.jsx` | Correction du champ `message` → `body` pour correspondre au backend. Ajout bouton "Tout marquer lu" via `POST /notifications/mark-all-read/`. Affichage du type de notification |
| `FraudCenter.jsx` | Adaptation au format réel des données backend (`passenger_id`, `ticket_id`, `reason` — pas de `passenger_phone`/`severity`) |
| `ProfilePage.jsx` | Ajout des champs `full_name`, `email`, `language`. Affichage des initiales du nom. Sélecteur de langue (fr/en/ar) |

### Nouvelles pages créées

| Page | Fichier | Routes |
|------|---------|--------|
| **Gestion des Véhicules** | `domains/vehicles/VehicleList.jsx` | `/dashboard/vehicles` |
| **Gestion des Trajets** | `domains/trips/TripList.jsx` | `/dashboard/trips` |
| **Horaires & Fréquences** | `domains/schedules/ScheduleList.jsx` | `/dashboard/schedules` |
| **Correspondances** | `domains/connections/ConnectionList.jsx` | `/dashboard/connections` |
| **Abonnements** | `domains/subscriptions/SubscriptionList.jsx` | `/dashboard/subscriptions` |
| **Grille Tarifaire** | `domains/fares/FareList.jsx` | `/dashboard/fares` |
| **Factures** | `domains/invoices/InvoiceList.jsx` | `/dashboard/invoices` |
| **Signalement Incidents** | `domains/incidents/IncidentList.jsx` | `/dashboard/incidents` |

### Nouveaux endpoints RTK Query (api.js)

Environ **40 nouveaux endpoints** ajoutés dans `store/api.js` avec tags de cache :

| Groupe | Endpoints |
|--------|-----------|
| **Vehicles** | `getVehicles`, `createVehicle`, `updateVehicle`, `deleteVehicle` |
| **Trips** | `getTrips`, `createTrip`, `startTrip`, `endTrip` |
| **Schedules** | `getSchedules`, `createSchedule`, `updateSchedule`, `deleteSchedule` |
| **Connections** | `getConnections`, `createConnection`, `updateConnection`, `deleteConnection` |
| **Notifications** | `markNotificationRead`, `markAllNotificationsRead` |
| **Incidents** | `getIncidents`, `reportIncident`, `resolveIncident` |
| **Subscriptions** | `getSubscriptionTypes`, `purchaseSubscription`, `getSubscriptionHistory` |
| **Fares** | `getFares`, `createFare`, `updateFare`, `deleteFare` |
| **Invoices** | `getInvoices` |
| **Disputes** | `resolveDispute` |

### Routing (`App.js`) — 18 routes dashboard

```
/dashboard
├── /                    → Dashboard BI
├── /map                 → Live Fleet Map
├── /trips               → Gestion Trajets
├── /vehicles            → Véhicules
├── /stations            → Stations & Routes
├── /schedules           → Horaires
├── /connections         → Correspondances
├── /subscriptions       → Abonnements
├── /fares               → Grille Tarifaire
├── /fines               → Infractions
├── /wallets             → Wallets
├── /users               → Utilisateurs
├── /incidents           → Incidents
├── /fraud               → Fraud Center
├── /invoices            → Factures
├── /notifications       → Notifications
├── /settings            → Paramètres
└── /profile             → Profil
```

### Sidebar — 18 éléments de navigation

Nouveaux items ajoutés : Gestion Trajets, Véhicules, Horaires, Correspondances, Abonnements, Grille Tarifaire, Incidents, Factures

---

## 2. Pages avec fonctionnalités complètes

| Page | CRUD | API connectée | Statut |
|------|------|---------------|--------|
| Dashboard BI | Lecture | ✅ Métriques temps réel | ✅ Complet |
| Live Fleet Map | Lecture | ✅ Polling 5s | ✅ Complet |
| Véhicules | CRUD | ✅ 4 endpoints | ✅ Complet |
| Trajets | Créer/Démarrer/Terminer | ✅ 4 endpoints | ✅ Complet |
| Stations | CRUD | ✅ 4 endpoints | ✅ Existant |
| Lignes | CRUD | ✅ 4 endpoints | ✅ Existant |
| Routes | CRUD | ✅ 4 endpoints | ✅ Existant |
| Horaires | CRUD | ✅ 4 endpoints | ✅ Complet |
| Correspondances | CRUD | ✅ 4 endpoints | ✅ Complet |
| Abonnements | Lecture | ✅ 3 endpoints | ✅ Complet |
| Grille Tarifaire | CRUD | ✅ 4 endpoints | ✅ Complet |
| Infractions | Lecture + Résolution litiges | ✅ 2 endpoints | ✅ Complet |
| Wallets | Lecture | ✅ 1 endpoint | ⚠️ Lock/UI only |
| Utilisateurs | CRUD | ✅ 4 endpoints | ✅ Existant |
| Incidents | Lecture + Résolution | ✅ 3 endpoints | ✅ Complet |
| Fraud Center | Lecture | ✅ 1 endpoint | ✅ Complet |
| Factures | Lecture | ✅ 1 endpoint | ✅ Complet |
| Notifications | Envoi + Marquer lu | ✅ 3 endpoints | ✅ Complet |
| Paramètres | Lecture/Écriture | ✅ 2 endpoints | ✅ Existant |
| Profil | Édition | ✅ 2 endpoints | ✅ Complet |

---

## 3. Points d'Attention

1. **Dépendances** : Vérifier que tous les packages dans `package.json` sont installés (`npm install`)
2. **Variables d'env** : Copier `.env.example` → `.env` et configurer `REACT_APP_API_URL`
3. **Wallet lock/unlock** : L'appel API backend pour geler/débloquer un wallet n'existe pas encore — implémentation UI avec alerte uniquement
4. **Export CSV** : Bouton visuel uniquement — nécessite endpoint backend de génération
5. **Dead code** : `pages/Dashboard.jsx` et `pages/LoginPage.jsx` sont des doublumes inutilisés (conservés pour compatibilité)
6. **Login form** : Le champ `device_id` est codé en dur — à paramétrer

---

## 4. Stats

- **Fichiers créés/modifiés** : ~22 fichiers
- **Nouvelles pages** : 8
- **Nouveaux endpoints API** : ~40
- **Routes dashboard** : 18
- **Bugs corrigés** : 6+
