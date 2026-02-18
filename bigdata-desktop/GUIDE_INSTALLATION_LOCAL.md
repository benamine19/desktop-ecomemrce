# 🚀 Guide d'Installation Complet - Application E-commerce Desktop

**Guide pour débutants - Étape par étape**

---

## 📋 Ce dont vous avez besoin avant de commencer

- Un ordinateur Windows
- Une connexion Internet
- 30 minutes de temps

---

## 🔧 ÉTAPE 1 : Installer les logiciels nécessaires

### 1.1 Installer Node.js

1. Allez sur : https://nodejs.org/
2. Téléchargez la version **LTS** (version recommandée)
3. Double-cliquez sur le fichier téléchargé
4. Cliquez sur **Suivant** → **Suivant** → **Installer**
5. Attendez la fin de l'installation

**✅ Vérifier l'installation :**
- Ouvrez PowerShell (Recherchez "PowerShell" dans le menu Démarrer)
- Tapez : `node --version`
- Vous devriez voir quelque chose comme : `v20.x.x`

---

### 1.2 Installer PostgreSQL (Base de données)

1. Allez sur : https://www.postgresql.org/download/windows/
2. Cliquez sur **Download the installer**
3. Téléchargez la version **16.x** (ou la plus récente)
4. Lancez l'installeur

**Pendant l'installation :**
- **Mot de passe :** Choisissez un mot de passe simple que vous n'oublierez pas (exemple : `postgres123`)
- **Port :** Laissez `5432` (par défaut)
- **Locale :** Choisissez "French, France" ou laissez par défaut
- Cochez **PostgreSQL Server** et **pgAdmin** (les autres sont optionnels)

**✅ Vérifier l'installation :**
- Recherchez "pgAdmin" dans le menu Démarrer
- Lancez **pgAdmin 4**
- Entrez votre mot de passe quand demandé

---

### 1.3 Installer Git (pour télécharger le projet)

1. Allez sur : https://git-scm.com/download/win
2. Téléchargez la version 64-bit
3. Lancez l'installeur en laissant **toutes les options par défaut**

**✅ Vérifier l'installation :**
- Ouvrez PowerShell
- Tapez : `git --version`
- Vous devriez voir : `git version 2.x.x`

---

## 📥 ÉTAPE 2 : Télécharger le projet

### 2.1 Créer un dossier pour le projet

1. Ouvrez **PowerShell**
2. Copiez-collez ces commandes **une par une** :

```powershell
cd Desktop
mkdir MesApplications
cd MesApplications
```

### 2.2 Télécharger depuis GitHub

Copiez-collez cette commande :

```powershell
git clone https://github.com/benamine19/desktop-ecomemrce.git
```

Attendez que le téléchargement se termine (vous verrez : "done")

### 2.3 Entrer dans le projet

```powershell
cd desktop-ecomemrce
cd bigdata-desktop
```

---

## 🗄️ ÉTAPE 3 : Créer la base de données

### 3.1 Ouvrir pgAdmin

1. Recherchez **pgAdmin 4** dans le menu Démarrer
2. Lancez-le (il peut prendre quelques secondes à s'ouvrir)
3. Entrez votre mot de passe PostgreSQL

### 3.2 Créer une nouvelle base de données

1. Dans le menu de gauche, cliquez sur **Servers** → **PostgreSQL 16**
2. Clic droit sur **Databases** → **Create** → **Database...**
3. Remplissez :
   - **Database name :** `ecommerce_db`
   - **Owner :** `postgres`
4. Cliquez sur **Save**

**✅ Succès :** Vous devriez voir `ecommerce_db` dans la liste des bases

---

## ⚙️ ÉTAPE 4 : Configurer l'application

### 4.1 Créer le fichier de configuration

Retournez dans PowerShell et copiez cette commande :

```powershell
Copy-Item .env.example .env
```

### 4.2 Modifier le fichier .env

1. Ouvrez le dossier du projet dans l'explorateur :

```powershell
explorer .
```

2. Trouvez le fichier **`.env`** (il peut être caché)
3. Ouvrez-le avec **Bloc-notes** (clic droit → Ouvrir avec → Bloc-notes)

4. **Remplacez TOUT le contenu** par ceci :

```env
# Configuration Base de Données Locale PostgreSQL
DB_HOST=localhost
DB_PORT=5432
DB_NAME=ecommerce_db
DB_USER=postgres
DB_PASSWORD=postgres123

# Remplacez postgres123 par VOTRE mot de passe PostgreSQL !

# Secret pour les tokens JWT
JWT_SECRET=votre_secret_super_securise_changez_moi

# Port du serveur Express
PORT=3000

# Environment
NODE_ENV=development
```

5. **IMPORTANT :** Changez `postgres123` par le mot de passe que vous avez choisi lors de l'installation de PostgreSQL

6. **Enregistrez** le fichier (Ctrl + S) et fermez

---

## 📦 ÉTAPE 5 : Installer les dépendances du projet

Retournez dans PowerShell et tapez :

```powershell
npm install
```

⏳ **Attendez** (cela peut prendre 2-5 minutes)

Vous verrez plein de texte défiler. C'est normal !

**✅ Succès :** Quand vous voyez "added XXX packages", c'est terminé

---

## 🎯 ÉTAPE 6 : Initialiser la base de données

Cette étape va :
- Créer toutes les tables nécessaires
- Ajouter 1200 produits
- Créer 2 comptes de test

```powershell
npm run init-all
```

⏳ **Attendez 10-30 secondes**

**✅ Succès :** Vous devriez voir :
```
✅ Base de données initialisée
✅ Tables créées
✅ 1200 produits insérés
✅ Utilisateurs créés
```

**❌ Si vous voyez une erreur :**
- Vérifiez que PostgreSQL est bien lancé (pgAdmin ouvert)
- Vérifiez que le mot de passe dans `.env` est correct
- Vérifiez que la base de données `ecommerce_db` existe

---

## 🚀 ÉTAPE 7 : Lancer l'application

### 7.1 Démarrer le serveur backend

Dans PowerShell, tapez :

```powershell
npm run server
```

**✅ Succès :** Vous devriez voir :
```
Serveur démarré sur le port 3000
Connexion à PostgreSQL réussie
```

**⚠️ IMPORTANT :** Ne fermez PAS cette fenêtre PowerShell !

---

### 7.2 Démarrer l'application Electron

1. Ouvrez une **NOUVELLE fenêtre PowerShell**
   - Clic droit sur le bouton Démarrer → PowerShell
   
2. Naviguez vers le projet :

```powershell
cd Desktop\MesApplications\desktop-ecomemrce\bigdata-desktop
```

3. Lancez l'application :

```powershell
npm start
```

**✅ Succès :** L'application s'ouvre avec la page de connexion !

---

## 🎉 ÉTAPE 8 : Utiliser l'application

### Comptes de test créés pour vous :

#### 👤 Compte Utilisateur (client)
- **Email :** `user@ecommerce.com`
- **Mot de passe :** `user123`
- **Rôle :** Peut acheter des produits

#### 👑 Compte Administrateur
- **Email :** `admin@ecommerce.com`
- **Mot de passe :** `admin123`
- **Rôle :** Accès au panneau d'administration

---

## 📱 Comment utiliser l'application

### En tant qu'Utilisateur :

1. Connectez-vous avec `user@ecommerce.com` / `user123`
2. **Onglet Produits :**
   - Parcourez les 1200 produits
   - Recherchez par nom
   - Filtrez par catégorie
   - Ajoutez au panier avec le bouton 🛒
3. **Onglet Panier :**
   - Vérifiez vos articles
   - Modifiez les quantités
   - Supprimez des articles
   - Passez commande
4. **Onglet Mes Commandes :**
   - Consultez l'historique de vos achats
   - Voyez les détails de chaque commande

### En tant qu'Admin :

1. Connectez-vous avec `admin@ecommerce.com` / `admin123`
2. **Onglet Statistiques :**
   - Chiffre d'affaires total
   - Nombre de commandes
   - Top 10 produits les plus vendus
   - Top 10 meilleurs clients
3. **Onglet Commandes :**
   - Toutes les commandes de tous les clients
   - Changez le statut (En attente → Expédiée → Livrée)
   - Voyez les détails de chaque commande
4. **Onglet Utilisateurs :**
   - Liste de tous les utilisateurs
   - Nombre de commandes par utilisateur
   - Montant total dépensé
   - Historique détaillé de chaque client

---

## 🔄 Comment relancer l'application plus tard

Vous avez fermé l'application et vous voulez la relancer ?

### Méthode rapide :

1. **Ouvrez PowerShell #1** (pour le serveur)
```powershell
cd Desktop\MesApplications\desktop-ecomemrce\bigdata-desktop
npm run server
```

2. **Ouvrez PowerShell #2** (pour l'app)
```powershell
cd Desktop\MesApplications\desktop-ecomemrce\bigdata-desktop
npm start
```

**💡 Astuce :** Créez un fichier `LANCER.txt` sur votre Bureau avec ces commandes pour vous en souvenir !

---

## ❗ Résolution des problèmes courants

### Problème 1 : "npm n'est pas reconnu"
**Solution :** Node.js n'est pas installé correctement
- Redémarrez votre PC
- Réinstallez Node.js depuis https://nodejs.org/

### Problème 2 : "Cannot connect to database"
**Solutions possibles :**
1. PostgreSQL n'est pas démarré
   - Ouvrez pgAdmin pour lancer PostgreSQL
2. Mauvais mot de passe dans `.env`
   - Vérifiez que `DB_PASSWORD=` correspond à votre mot de passe
3. Base de données pas créée
   - Ouvrez pgAdmin et créez `ecommerce_db`

### Problème 3 : "Port 3000 déjà utilisé"
**Solution :** Le serveur est déjà en cours d'exécution
- Fermez toutes les fenêtres PowerShell
- Relancez `npm run server`

### Problème 4 : "Cannot find module"
**Solution :** Les dépendances ne sont pas installées
```powershell
npm install
```

### Problème 5 : L'application s'ouvre mais je ne vois rien / page blanche
**Solution :** Le serveur backend n'est pas lancé
- Vérifiez que `npm run server` tourne dans une autre fenêtre PowerShell
- Vous devriez voir "Serveur démarré sur le port 3000"

---

## 📞 Besoin d'aide ?

Si quelque chose ne fonctionne pas :

1. **Vérifiez les logs d'erreur** dans PowerShell (en rouge)
2. **Redémarrez tout :**
   - Fermez toutes les fenêtres PowerShell
   - Fermez l'application Electron
   - Relancez d'abord `npm run server`
   - Puis `npm start`
3. **Vérifiez pgAdmin :** PostgreSQL doit être vert/connecté
4. **Contactez votre ami** qui vous a partagé ce projet !

---

## 📚 Structure du projet (pour votre information)

```
bigdata-desktop/
├── backend/               # Serveur Express (API)
│   ├── controllers/       # Logique métier
│   ├── routes/           # Routes API
│   └── server.js         # Point d'entrée serveur
├── frontend/             # Interface utilisateur
│   ├── login.html        # Page de connexion
│   ├── dashboard.html    # Page utilisateur
│   └── admin.html        # Page administrateur
├── electron/             # Configuration Electron
│   └── main.js          # Fenêtre de l'application
├── database/            # Base de données
│   └── schema.sql       # Structure et données
├── scripts/             # Scripts utilitaires
│   ├── init-database.js # Initialisation DB
│   └── create-admin.js  # Création utilisateurs
├── package.json         # Dépendances
└── .env                 # Configuration (SECRET!)
```

---

## 🔐 Sécurité

**⚠️ IMPORTANT :**
- Ne partagez JAMAIS votre fichier `.env` avec personne
- Il contient votre mot de passe de base de données
- Changez `JWT_SECRET` dans `.env` avant d'utiliser en production
- Les mots de passe de test (`admin123`, `user123`) doivent être changés

---

## ✨ Fonctionnalités de l'application

### Pour les Clients :
- ✅ Inscription / Connexion sécurisée (bcrypt + JWT)
- ✅ 1200+ produits disponibles
- ✅ Recherche et filtres par catégorie
- ✅ Panier avec gestion des quantités
- ✅ Passage de commande
- ✅ Historique des commandes
- ✅ Suivi des statuts

### Pour les Admins :
- ✅ Dashboard avec statistiques en temps réel
- ✅ Chiffre d'affaires total
- ✅ Gestion complète des commandes
- ✅ Top produits vendus
- ✅ Top clients
- ✅ Gestion des utilisateurs
- ✅ Historique détaillé par client
- ✅ Changement de statut de commande

### Technique :
- ✅ Electron 40.4.1 (application desktop)
- ✅ Express 5.2.1 (API REST)
- ✅ PostgreSQL 17.7 (base de données)
- ✅ Authentification JWT
- ✅ Hachage bcrypt des mots de passe
- ✅ Interface responsive
- ✅ Pagination automatique
- ✅ Gestion du stock en temps réel
- ✅ Index de performance sur la base

---

## 🎓 Prochaines étapes (optionnel)

Une fois que tout fonctionne, vous pouvez :

1. **Ajouter vos propres produits :**
   - Modifiez `database/schema.sql`
   - Relancez `npm run init-all`

2. **Créer de nouveaux utilisateurs :**
   - Utilisez la page d'inscription
   - Ou modifiez `scripts/create-admin.js`

3. **Personnaliser l'interface :**
   - Modifiez les fichiers HTML dans `frontend/`
   - Les couleurs CSS sont dans les balises `<style>`

4. **Comprendre le code :**
   - Tous les fichiers sont commentés en français
   - Commencez par `backend/server.js`
   - Puis regardez les contrôleurs dans `backend/controllers/`

---

## 🎉 Félicitations !

Vous avez réussi à installer et lancer une application e-commerce complète !

C'est une vraie application professionnelle avec :
- Backend sécurisé
- Base de données PostgreSQL
- Interface desktop
- Authentification complète
- Panel d'administration

**Bon apprentissage ! 🚀**

---

*Version : 1.0.0*  
*Date : Février 2026*  
*Créé avec ❤️ pour les débutants*
