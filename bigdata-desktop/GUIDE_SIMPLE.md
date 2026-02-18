# 🎯 GUIDE SIMPLE - Initialisation de votre base de données Railway

## 🚀 LA COMMANDE MAGIQUE (Tout en une fois)

Ouvrez PowerShell dans le dossier `bigdata-desktop` et tapez :

```bash
npm run init-all
```

✨ **Cette commande fait TOUT automatiquement :**
- ✅ Crée les 4 tables (users, products, orders, order_items)
- ✅ Crée tous les index pour la performance
- ✅ Insère 1200+ produits dans la base de données
- ✅ Crée les utilisateurs admin et test avec les bons mots de passe

**Durée : environ 30 secondes**

---

## 📋 OU si vous préférez étape par étape :

### Option A : Créer seulement les tables et produits
```bash
npm run init
```

### Option B : Créer seulement les utilisateurs
```bash
npm run setup
```

---

## ✅ Que va-t-il se passer ?

### Pendant `npm run init-all`, vous verrez :

```
🚀 Initialisation de la base de données Railway...

📄 Lecture du fichier: database/schema.sql
✅ Fichier schema.sql chargé

🔌 Connexion à Railway...
✅ Connecté à Railway

⏳ Exécution du schéma SQL...
   - Création des tables
   - Création des index
   - Insertion de 1200+ produits
   Cela peut prendre quelques secondes...

✅ Schéma exécuté avec succès !

📊 Tables créées:
   ✓ users
   ✓ products
   ✓ orders
   ✓ order_items

🛍️  Produits insérés: 1200

🎉 Base de données initialisée avec succès !

🔧 Création de l'utilisateur admin...
✅ Admin créé : admin@ecommerce.com / admin123
✅ Utilisateur créé : user@ecommerce.com / user123

🎉 Comptes de test créés avec succès !
```

---

## 🎮 Ensuite, lancez l'application :

### Terminal 1 : Démarrer le serveur
```bash
npm run server
```

### Terminal 2 : Lancer Electron
```bash
npm start
```

---

## 👥 Connectez-vous avec :

- **Admin** : admin@ecommerce.com / admin123
- **User** : user@ecommerce.com / user123

---

## ❌ Si vous avez une erreur ?

### Erreur de connexion à Railway
- Vérifiez votre connexion internet
- Vérifiez que le service Railway est actif sur railway.app
- Vérifiez le fichier `.env`

### Les tables existent déjà
Si vous relancez le script, il ne fera rien (les tables existent déjà). C'est normal !

### Autre erreur
Envoyez-moi le message d'erreur complet.

---

## 📝 Commandes disponibles :

| Commande | Description |
|----------|-------------|
| `npm run init-all` | 🔥 TOUT en une fois (recommandé) |
| `npm run init` | Créer tables et produits uniquement |
| `npm run setup` | Créer utilisateurs uniquement |
| `npm run server` | Démarrer le serveur Express |
| `npm start` | Lancer l'application Electron |
| `npm run dev` | Serveur + Electron en même temps |

---

## 🎉 C'est tout !

**Une seule commande suffit : `npm run init-all`**

Puis lancez l'application avec `npm run server` + `npm start`
