# 🚂 Configuration Railway

Votre application est maintenant configurée pour utiliser PostgreSQL sur Railway.

## 📊 Informations de connexion

- **Host**: metro.proxy.rlwy.net
- **Port**: 22811
- **Database**: railway
- **User**: postgres

## 🔧 Initialiser la base de données

### Option 1 : Via psql (Recommandé)

```bash
# Se connecter à la base de données Railway
psql postgresql://postgres:GlwxrQKdJZcXhwTVDuwYTWfkTPRMEawF@metro.proxy.rlwy.net:22811/railway

# Puis copier-coller le contenu de database/schema.sql
# Ou exécuter directement :
\i database/schema.sql
```

### Option 2 : En ligne de commande

```bash
psql postgresql://postgres:GlwxrQKdJZcXhwTVDuwYTWfkTPRMEawF@metro.proxy.rlwy.net:22811/railway -f database/schema.sql
```

### Option 3 : Via l'interface Railway

1. Aller sur [Railway.app](https://railway.app/)
2. Ouvrir votre projet
3. Cliquer sur votre base de données PostgreSQL
4. Onglet "Query"
5. Copier-coller le contenu de `database/schema.sql`
6. Exécuter

## ✅ Vérifier la connexion

Une fois le schéma exécuté, lancez le serveur :

```bash
npm run server
```

Vous devriez voir :
```
✅ Connexion à PostgreSQL réussie
🚀 Serveur Express démarré sur http://localhost:3000
```

## 🔒 Sécurité

⚠️ **Important** : Ne partagez jamais votre mot de passe de base de données !

Le fichier `.env` contient déjà les bonnes informations et est dans le `.gitignore`.

## 🌐 URLs

- **DATABASE_URL complète** : 
  ```
  postgresql://postgres:GlwxrQKdJZcXhwTVDuwYTWfkTPRMEawF@metro.proxy.rlwy.net:22811/railway
  ```

- **API Health Check** : 
  ```
  http://localhost:3000/health
  ```

## 📝 Notes

- La base de données Railway est hébergée dans le cloud
- Pas besoin d'installer PostgreSQL localement
- La connexion utilise SSL par défaut
- Le timeout de connexion est de 2 secondes

## 🆘 Problèmes courants

### Erreur de connexion
- Vérifier que l'IP est autorisée dans Railway
- Vérifier les identifiants dans `.env`
- Vérifier que le service Railway est actif

### Timeout
- Vérifier votre connexion internet
- Le serveur Railway peut être en veille (première connexion plus lente)

---

**Tout est configuré ! Vous pouvez maintenant lancer votre application.** 🎉
