# 📊 Guide d'Insertion Massive de Données - BIG DATA

Ce guide explique comment insérer **des milliers de lignes** dans la base de données pour votre module Big Data.

---

## 📈 Ce qui sera inséré

Le script `insert-big-data.sql` va créer :

| Table | Nombre de lignes | Détails |
|-------|------------------|---------|
| **products** | 6 000 | 50+ catégories différentes, prix variés |
| **users** | 1 000 | Utilisateurs + admins avec noms français |
| **orders** | 3 000 | Commandes avec différents statuts |
| **order_items** | ~9 000 | Articles de commandes (3 par commande en moyenne) |
| **TOTAL** | **~19 000 lignes** | Parfait pour Big Data! |

---

## 🚀 MÉTHODE 1 : Commande NPM (la plus simple)

### Étape 1 : Vérifier que la base est initialisée

Avant d'insérer les données massives, assurez-vous que les tables existent :

```powershell
npm run init-all
```

✅ Vous devriez voir : "Base de données initialisée"

---

### Étape 2 : Lancer l'insertion massive

```powershell
npm run bigdata
```

⏳ **Attendez 2-5 minutes** (c'est normal, 19 000 lignes sont insérées !)

✅ **Succès :** Vous verrez :
```
═══════════════════════════════════════════
       INSERTION RÉUSSIE!
═══════════════════════════════════════════

📊 STATISTIQUES DE LA BASE DE DONNÉES:
   👥 Utilisateurs      : 1000
   📦 Produits          : 6000
   🛒 Commandes         : 3000
   📋 Articles vendus   : ~9000
   💰 Revenu total      : XXX XXX €

   📈 TOTAL DE LIGNES   : ~19000
```

---

## 🗄️ MÉTHODE 2 : Via pgAdmin (manuel)

Si vous préférez utiliser pgAdmin directement :

### Étape 1 : Ouvrir pgAdmin

1. Lancez **pgAdmin 4**
2. Connectez-vous à votre serveur PostgreSQL
3. Cliquez sur **ecommerce_db**

### Étape 2 : Ouvrir Query Tool

1. Clic droit sur **ecommerce_db** → **Query Tool**
2. Une fenêtre d'édition SQL s'ouvre

### Étape 3 : Copier le script

1. Ouvrez le fichier : `database/insert-big-data.sql`
2. **Copiez TOUT le contenu** (Ctrl + A, puis Ctrl + C)
3. **Collez** dans Query Tool de pgAdmin (Ctrl + V)

### Étape 4 : Exécuter

1. Cliquez sur le bouton **▶️ Execute** (ou F5)
2. ⏳ Attendez 2-5 minutes
3. ✅ Regardez les messages dans l'onglet "Messages"

---

## 📊 Vérifier que ça a fonctionné

### Dans PowerShell (avec npm) :

```powershell
npm run server
```

Puis ouvrez l'application avec `npm start` et :
- Allez dans l'onglet **Produits** → Vous devriez voir 6000 produits
- Connectez-vous en **admin** → Dashboard affiche toutes les statistiques

---

### Dans pgAdmin (SQL) :

Ouvrez Query Tool et exécutez :

```sql
-- Compter les lignes de chaque table
SELECT 
  (SELECT COUNT(*) FROM users) as total_users,
  (SELECT COUNT(*) FROM products) as total_products,
  (SELECT COUNT(*) FROM orders) as total_orders,
  (SELECT COUNT(*) FROM order_items) as total_items;
```

✅ Vous devriez voir environ :
- `total_users`: 1000
- `total_products`: 6000
- `total_orders`: 3000
- `total_items`: 9000

---

## ⚠️ IMPORTANT - À savoir

### 1. **Temps d'exécution**
- Sur un PC moderne : 2-3 minutes
- Sur un PC plus ancien : 4-5 minutes
- **Ne fermez PAS PowerShell pendant l'insertion !**

### 2. **Espace disque requis**
- Les données prendront environ **200-300 MB**
- Vérifiez que vous avez assez d'espace sur votre disque C:

### 3. **Mémoire RAM**
- PostgreSQL peut utiliser 500 MB - 1 GB de RAM pendant l'insertion
- C'est normal pour du Big Data

### 4. **Réinitialiser les données**

Si vous voulez **supprimer** toutes les données et recommencer :

Ouvrez Query Tool dans pgAdmin et exécutez :

```sql
-- ⚠️ ATTENTION : Cela supprime TOUTES les données !
TRUNCATE TABLE order_items, orders, products, users RESTART IDENTITY CASCADE;
```

Puis relancez :
```powershell
npm run init-all
npm run bigdata
```

---

## 🎓 Pourquoi c'est utile pour Big Data ?

### 1. **Volume de données réaliste**
- 19 000 lignes = Suffisant pour tester les performances
- Permet d'étudier l'optimisation des requêtes

### 2. **Index de performance**
Les index créés permettent des requêtes rapides :
```sql
-- Déjà créés dans schema.sql :
- idx_users_email
- idx_products_category
- idx_products_name
- idx_orders_user_id
- idx_orders_status
- idx_order_items_product_id
```

### 3. **Requêtes analytiques**
Vous pouvez tester des requêtes complexes :

```sql
-- Top 10 produits les plus vendus
SELECT 
  p.name, 
  SUM(oi.quantity) as total_sold,
  SUM(oi.quantity * oi.price) as revenue
FROM order_items oi
JOIN products p ON oi.product_id = p.id
GROUP BY p.id, p.name
ORDER BY total_sold DESC
LIMIT 10;

-- Évolution des ventes par mois
SELECT 
  DATE_TRUNC('month', created_at) as month,
  COUNT(*) as orders_count,
  SUM(total_amount) as revenue
FROM orders
WHERE status != 'cancelled'
GROUP BY month
ORDER BY month;

-- Clients les plus actifs
SELECT 
  u.name,
  u.email,
  COUNT(o.id) as total_orders,
  SUM(o.total_amount) as total_spent
FROM users u
LEFT JOIN orders o ON u.id = o.user_id
GROUP BY u.id, u.name, u.email
ORDER BY total_spent DESC
LIMIT 20;
```

---

## 🐛 Résolution des problèmes

### ❌ "Cannot connect to database"
**Solution :** 
1. Vérifiez que PostgreSQL est lancé (ouvrez pgAdmin)
2. Vérifiez votre fichier `.env`
3. Le mot de passe est-il correct ?

### ❌ "relation does not exist"
**Solution :** Les tables n'existent pas encore
```powershell
npm run init-all
```
Puis réessayez `npm run bigdata`

### ❌ "out of memory"
**Solution :** Votre PC manque de RAM
- Fermez les autres applications
- Relancez PostgreSQL
- Réessayez

### ❌ Le script prend plus de 10 minutes
**Solution :** 
1. Vérifiez votre disque dur (SSD = plus rapide)
2. Vérifiez que vous avez assez d'espace disque
3. Redémarrez PostgreSQL

---

## 📝 Structure des données générées

### Produits
- **Noms variés** avec marques, catégories, références
- **50+ catégories** : Électronique, Gaming, Vêtements, etc.
- **Prix** : Entre 5€ et 2999€
- **Stock** : Entre 1 et 500 unités

### Utilisateurs
- **Noms français** réalistes (prénoms + noms)
- **95% utilisateurs**, 5% admins
- **Emails uniques** : prenom.nom1@example.com

### Commandes
- **Statuts variés** : 70% delivered, 15% shipped, etc.
- **1-8 articles** par commande
- **Dates** : Réparties sur les 6 derniers mois

---

## 🎯 Commandes utiles

```powershell
# Initialiser la base (tables vides)
npm run init-all

# Insérer les données massives
npm run bigdata

# Lancer le serveur
npm run server

# Lancer l'application
npm start

# Tout en un (après npm run bigdata)
npm run server
# Puis dans un autre PowerShell :
npm start
```

---

## 💡 Conseils pour votre présentation Big Data

1. **Montrez les statistiques** : 19 000 lignes, temps d'insertion
2. **Expliquez les index** : Comment ils accélèrent les requêtes
3. **Démonstration de requêtes** : Top produits, évolution des ventes
4. **Performance** : Comparez requêtes avec/sans index
5. **Pagination** : L'application gère 6000 produits avec pagination

---

## ✅ Checklist pour le prof

- ✅ 6000 produits insérés
- ✅ 1000 utilisateurs créés
- ✅ 3000 commandes générées
- ✅ ~9000 articles de commandes
- ✅ Total : ~19 000 lignes
- ✅ Index de performance configurés
- ✅ Requêtes analytiques testées
- ✅ Application fonctionne avec ce volume

---

**🎉 Vous êtes prêt pour votre module Big Data !**

*Temps total d'installation : 5-10 minutes*  
*Volume de données : ~19 000 lignes*  
*Taille : ~200 MB*
