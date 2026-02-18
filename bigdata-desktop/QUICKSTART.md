# 🚀 Démarrage Rapide

## ⚡ Lancer l'application en 3 étapes

### 1️⃣ Initialiser TOUT automatiquement (base de données + utilisateurs)

```bash
npm run init-all
```

> **Note** : Cette commande fait TOUT en une fois :
> - Crée les tables (users, products, orders, order_items)
> - Crée les index pour la performance
> - Insère 1200+ produits de test
> - Crée les utilisateurs admin et test

**OU** si vous préférez étape par étape :

```bash
# Étape A : Créer les tables et produits
npm run init

# Étape B : Créer les utilisateurs
npm run setup
```

### 2️⃣ Démarrer le serveur Express

```bash
npm run server
```

Vous devriez voir :
```
✅ Connexion à PostgreSQL réussie
🚀 Serveur Express démarré sur http://localhost:3000
```

### 3️⃣ Lancer l'application Electron

**Dans un nouveau terminal** :

```bash
npm start
```

L'application desktop s'ouvre automatiquement ! 🎉

---

## 👥 Se connecter

### Compte Admin
- **Email** : `admin@ecommerce.com`
- **Mot de passe** : `admin123`
- **Accès** : Statistiques, gestion commandes, historique utilisateurs

### Compte Utilisateur
- **Email** : `user@ecommerce.com`
- **Mot de passe** : `user123`
- **Accès** : Voir produits, acheter, historique commandes

---

## 📝 Alternative : Lancer tout en une commande

Si `concurrently` est installé :

```bash
npm install concurrently --save-dev
npm run dev
```

Cela lance le serveur ET Electron en même temps.

---

## ✅ Vérifier que tout fonctionne

1. **Test API** : Ouvrir http://localhost:3000/health
   - Devrait retourner `{"status":"healthy","database":"connected"}`

2. **Test Frontend** : L'application Electron devrait afficher la page de login

3. **Test Login** : Se connecter avec un des comptes de test

4. **Test Produits** : Voir la liste des 1200+ produits avec pagination

---

## 🐛 En cas de problème

### Le serveur ne démarre pas
```bash
# Vérifier les dépendances
npm install

# Vérifier le fichier .env
cat .env
```

### Erreur de connexion à la base de données
```bash
# Tester la connexion Railway
psql postgresql://postgres:aLiNrIzbYOgGWpnhoSkdUWAyqLcMmmLE@gondola.proxy.rlwy.net:45694/railway -c "SELECT 1;"
```

### Electron ne se lance pas
```bash
# Réinstaller Electron
npm install electron --save-dev
```

---

## 📚 Documentation complète

- [README.md](README.md) - Documentation complète
- [RAILWAY_SETUP.md](RAILWAY_SETUP.md) - Configuration Railway détaillée

---

**C'est tout ! Profitez de votre application e-commerce ! 🛍️**
