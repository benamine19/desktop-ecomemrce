// Backend Express Server - Point d'entrée du serveur API
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
require('dotenv').config();

// Import des routes
const authRoutes = require('./routes/auth');
const productsRoutes = require('./routes/products');
const ordersRoutes = require('./routes/orders');

// Initialisation de l'application Express
const app = express();
const PORT = process.env.PORT || 3000;

// Configuration de la connexion PostgreSQL
const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'ecommerce_db',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  max: 20, // Nombre maximum de clients dans le pool
  idleTimeoutMillis: 30000, // Durée avant qu'un client inactif soit déconnecté
  connectionTimeoutMillis: 10000, // Temps d'attente pour établir une connexion (augmenté pour Railway)
  // Configuration SSL pour Railway (base de données cloud)
  ssl: process.env.DB_HOST !== 'localhost' ? {
    rejectUnauthorized: false // Nécessaire pour Railway et autres services cloud
  } : false
});

// Test de la connexion à la base de données
pool.connect((err, client, release) => {
  if (err) {
    console.error('❌ Erreur de connexion à PostgreSQL:', err.stack);
  } else {
    console.log('✅ Connexion à PostgreSQL réussie');
    release();
  }
});

// Rendre le pool disponible globalement pour les contrôleurs
app.locals.db = pool;

// Middlewares
app.use(cors()); // Active CORS pour permettre les requêtes cross-origin
app.use(express.json()); // Parse les requêtes JSON
app.use(express.urlencoded({ extended: true })); // Parse les données URL-encoded

// Middleware de logging pour toutes les requêtes
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// Routes de l'API
app.use('/api/auth', authRoutes); // Routes d'authentification
app.use('/api/products', productsRoutes); // Routes des produits
app.use('/api/orders', ordersRoutes); // Routes des commandes

// Route de base pour vérifier que le serveur fonctionne
app.get('/', (req, res) => {
  res.json({
    message: 'E-commerce API Server',
    version: '1.0.0',
    status: 'running'
  });
});

// Route de santé pour vérifier la connexion à la base de données
app.get('/health', async (req, res) => {
  try {
    await pool.query('SELECT NOW()');
    res.json({ status: 'healthy', database: 'connected' });
  } catch (error) {
    res.status(500).json({ status: 'unhealthy', database: 'disconnected', error: error.message });
  }
});

// Middleware de gestion des erreurs 404
app.use((req, res) => {
  res.status(404).json({ error: 'Route non trouvée' });
});

// Middleware de gestion des erreurs globales
app.use((error, req, res, next) => {
  console.error('❌ Erreur serveur:', error);
  res.status(500).json({
    error: 'Erreur interne du serveur',
    message: process.env.NODE_ENV === 'development' ? error.message : undefined
  });
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`🚀 Serveur Express démarré sur http://localhost:${PORT}`);
  console.log(`📊 Environnement: ${process.env.NODE_ENV || 'development'}`);
});

// Gestion de la fermeture propre du serveur
process.on('SIGTERM', () => {
  console.log('SIGTERM reçu, fermeture du serveur...');
  pool.end(() => {
    console.log('Pool PostgreSQL fermé');
    process.exit(0);
  });
});

module.exports = app;
