# 🛍️ E-commerce Desktop Application

Application desktop e-commerce complète construite avec **Electron**, **Express**, et **PostgreSQL**.

---

## 🚀 Guides d'Installation

### 👉 **NOUVEAU** : Installation Locale (PostgreSQL sur votre PC)
**📖 [GUIDE_INSTALLATION_LOCAL.md](GUIDE_INSTALLATION_LOCAL.md)** ← **Guide complet pour débutants**

Ce guide explique **étape par étape** comment :
- ✅ Installer tous les logiciels nécessaires (Node.js, PostgreSQL, Git)
- ✅ Télécharger et configurer le projet
- ✅ Créer la base de données locale
- ✅ Lancer l'application
- ✅ Résoudre les problèmes courants

**Parfait si vous découvrez le développement !**

### Autres guides disponibles :
- 📖 [QUICKSTART.md](QUICKSTART.md) - Démarrage rapide (utilisateurs avancés)
- 📖 [RAILWAY_SETUP.md](RAILWAY_SETUP.md) - Configuration avec Railway (cloud)
- 📖 [GUIDE_SIMPLE.md](GUIDE_SIMPLE.md) - Guide simplifié

### 🎓 **Pour les projets Big Data :**
**📊 [BIGDATA_INSERTION.md](BIGDATA_INSERTION.md)** ← **Guide d'insertion massive de données**

Ce guide permet d'insérer **19 000 lignes** de données :
- ✅ 6 000 produits (50+ catégories)
- ✅ 1 000 utilisateurs
- ✅ 3 000 commandes
- ✅ ~9 000 articles de commandes

**Commande simple :** `npm run bigdata`

---

## 📋 Fonctionnalités

### Utilisateurs
- ✅ Authentification sécurisée (bcrypt + JWT)
- ✅ Inscription et connexion
- ✅ Navigation des produits avec pagination
- ✅ Recherche de produits
- ✅ Ajout au panier
- ✅ Passage de commandes
- ✅ Historique des commandes

### Administrateurs
- ✅ Dashboard admin dédié
- ✅ Statistiques globales (total commandes, revenu, panier moyen)
- ✅ Top 10 produits les plus vendus
- ✅ Top 10 clients par dépenses
- ✅ Gestion des commandes (modification de statut)
- ✅ Historique détaillé par utilisateur

### Performance
- ✅ Index sur email, user_id, product_id pour des requêtes rapides
- ✅ Pagination des produits
- ✅ Pool de connexions PostgreSQL
- ✅ +1000 produits en base de données

## 🏗️ Architecture

```
bigdata-desktop/
├── electron/
│   └── main.js              # Point d'entrée Electron
├── backend/
│   ├── server.js            # Serveur Express
│   ├── controllers/
│   │   ├── auth.js          # Authentification
│   │   ├── products.js      # Gestion des produits
│   │   └── orders.js        # Gestion des commandes
│   └── routes/
│       ├── auth.js          # Routes d'authentification
│       ├── products.js      # Routes des produits
│       └── orders.js        # Routes des commandes
├── frontend/
│   ├── login.html           # Page de connexion/inscription
│   ├── dashboard.html       # Dashboard utilisateur
│   └── admin.html           # Dashboard admin
├── database/
│   └── schema.sql           # Schéma de base de données
├── .env                     # Configuration
└── package.json
```

## 📦 Prérequis

- **Node.js** (v16 ou supérieur)
- **PostgreSQL** (v12 ou supérieur)
- **npm** ou **yarn**

## 🚀 Installation

### 1. Cloner le projet

```bash
cd bigdata-desktop
```

### 2. Installer les dépendances

```bash
npm install
```

Les dépendances déjà installées :
- `electron` - Framework desktop
- `express` - Serveur web
- `pg` - Client PostgreSQL
- `bcrypt` - Hash de mots de passe
- `jsonwebtoken` - Authentification JWT
- `cors` - Support CORS

Pour installer une dépendance manquante (optionnel) :
```bash
npm install dotenv
```

### 3. Configurer PostgreSQL

#### ✅ Base de données Railway (Configurée)

Ce projet utilise **PostgreSQL sur Railway** (base de données cloud).

**Initialiser la base de données Railway** :

```bash
# Option 1 : Via psql
psql postgresql://postgres:GlwxrQKdJZcXhwTVDuwYTWfkTPRMEawF@metro.proxy.rlwy.net:22811/railway -f database/schema.sql

# Option 2 : Via l'interface Railway
# 1. Aller sur railway.app
# 2. Ouvrir votre base de données
# 3. Onglet "Query" 
# 4. Copier-coller le contenu de database/schema.sql
```

📖 Voir [RAILWAY_SETUP.md](RAILWAY_SETUP.md) pour plus de détails.

#### Alternative : PostgreSQL Local
Si vous préférez utiliser PostgreSQL localement :

- Windows : Télécharger depuis [postgresql.org](https://www.postgresql.org/download/windows/)
- Linux : `sudo apt install postgresql postgresql-contrib`
- Mac : `brew install postgresql`

```bash
# Créer la base de données
psql -U postgres
CREATE DATABASE ecommerce_db;
\q

# Modifier le .env avec vos paramètres locaux
# Exécuter le schéma
psql -U postgres -d ecommerce_db -f database/schema.sql
```

### 4. Configuration (.env)

Le fichier `.env` est déjà configuré avec **Railway** :

```env
DB_HOST=metro.proxy.rlwy.net
DB_PORT=22811
DB_NAME=railway
DB_USER=postgres
DB_PASSWORD=GlwxrQKdJZcXhwTVDuwYTWfkTPRMEawF
PORT=3000
JWT_SECRET=dev_secret_key_change_in_production
NODE_ENV=development
```

✅ **Aucune modification nécessaire** - La base de données Railway est déjà configurée !

## 🎮 Utilisation

### Lancer l'application en mode développement

#### Option 1 : Lancer séparément

Terminal 1 - Démarrer le serveur Express :
```bash
npm run server
```

Terminal 2 - Démarrer Electron :
```bash
npm start
```

#### Option 2 : Lancer ensemble (nécessite concurrently)

```bash
npm install concurrently --save-dev
npm run dev
```

### Scripts disponibles

```json
{
  "start": "electron .",           // Démarre Electron
  "server": "node backend/server.js", // Démarre le serveur Express
  "dev": "concurrently \"npm run server\" \"npm start\"" // Les deux ensemble
}
```

## 👥 Comptes de test

Le fichier `schema.sql` crée automatiquement 2 comptes :

### Compte Admin
- **Email**: `admin@ecommerce.com`
- **Mot de passe**: `admin123`
- **Accès**: Dashboard admin avec statistiques complètes

### Compte Utilisateur
- **Email**: `user@ecommerce.com`
- **Mot de passe**: `user123`
- **Accès**: Dashboard utilisateur standard

⚠️ **Note**: Les mots de passe sont hachés avec bcrypt dans la base de données.

## 📊 Base de données

### Tables

#### `users`
- id (PRIMARY KEY)
- email (UNIQUE, INDEX)
- password (hash bcrypt)
- name
- role ('user' ou 'admin')
- created_at

#### `products`
- id (PRIMARY KEY)
- name (INDEX)
- description
- price
- stock
- category (INDEX)
- image_url
- created_at

#### `orders`
- id (PRIMARY KEY)
- user_id (FOREIGN KEY, INDEX)
- total_amount
- status (INDEX)
- created_at (INDEX)

#### `order_items`
- id (PRIMARY KEY)
- order_id (FOREIGN KEY, INDEX)
- product_id (FOREIGN KEY, INDEX)
- quantity
- price
- created_at

### Index pour la performance

```sql
-- Recherche rapide des utilisateurs par email
idx_users_email

-- Filtrage par catégorie et recherche de produits
idx_products_category, idx_products_name

-- Récupération rapide des commandes d'un utilisateur
idx_orders_user_id, idx_orders_status, idx_orders_created_at

-- Statistiques de ventes
idx_order_items_order_id, idx_order_items_product_id
```

## 🔐 Sécurité

- **Mots de passe** : Hachés avec bcrypt (10 rounds)
- **Sessions** : JWT avec expiration de 24h
- **SQL Injection** : Requêtes paramétrées avec pg
- **XSS** : Validation des données côté serveur
- **CORS** : Activé pour le développement

⚠️ **Important** : Changez le `JWT_SECRET` en production !

## 🛠️ Développement

### Structure du code

- **Electron (main.js)** : Crée la fenêtre et charge le frontend
- **Backend (server.js)** : API REST avec Express
- **Controllers** : Logique métier (auth, products, orders)
- **Routes** : Endpoints de l'API
- **Frontend** : HTML/CSS/JS vanilla (pas de framework)

### Middlewares

```javascript
// Vérifier le token JWT
verifyToken(req, res, next)

// Vérifier le rôle admin
verifyAdmin(req, res, next)
```

### API Endpoints

#### Authentification
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion
- `GET /api/auth/verify` - Vérifier le token

#### Produits
- `GET /api/products` - Liste avec pagination
- `GET /api/products/:id` - Détails d'un produit
- `GET /api/products/categories` - Liste des catégories
- `POST /api/products` - Créer (admin)
- `PUT /api/products/:id` - Modifier (admin)
- `DELETE /api/products/:id` - Supprimer (admin)

#### Commandes
- `POST /api/orders` - Créer une commande
- `GET /api/orders` - Mes commandes
- `GET /api/orders/:id` - Détails d'une commande
- `GET /api/orders/admin/all` - Toutes les commandes (admin)
- `GET /api/orders/admin/statistics` - Statistiques (admin)
- `GET /api/orders/admin/user/:userId` - Historique utilisateur (admin)
- `PATCH /api/orders/:id/status` - Modifier statut (admin)

## 🐛 Débogage

### Problèmes courants

#### Le serveur ne démarre pas
- Vérifier que PostgreSQL est démarré
- Vérifier les identifiants dans `.env`
- Vérifier que le port 3000 est disponible

#### Electron ne se lance pas
- Installer les dépendances : `npm install`
- Vérifier que Node.js est installé

#### Erreur de connexion à la base de données
```bash
# Vérifier que PostgreSQL est actif
sudo service postgresql status  # Linux
pg_ctl status                   # Windows
brew services list              # Mac

# Tester la connexion
psql -U postgres -d ecommerce_db
```

### Logs

- **Backend** : Console du terminal où `npm run server` est exécuté
- **Frontend** : DevTools Electron (F12)

## 📈 Améliorations futures

- [ ] Upload d'images pour les produits
- [ ] Filtres avancés (prix, catégorie)
- [ ] Gestion du profil utilisateur
- [ ] Notifications en temps réel
- [ ] Export des statistiques (CSV, PDF)
- [ ] Mode hors ligne avec synchronisation
- [ ] Tests unitaires et d'intégration
- [ ] Docker pour faciliter le déploiement

## 📄 Licence

Ce projet est sous licence ISC.

## 👨‍💻 Auteur

Développé comme application desktop de démonstration e-commerce.

---

**Bonne utilisation ! 🎉**
