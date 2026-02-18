// Script utilitaire pour créer un utilisateur admin
// Usage: node scripts/create-admin.js

const bcrypt = require('bcrypt');
const { Pool } = require('pg');
require('dotenv').config();

// Configuration de la connexion PostgreSQL
const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  connectionTimeoutMillis: 10000, // Timeout augmenté pour Railway
  ssl: process.env.DB_HOST !== 'localhost' ? {
    rejectUnauthorized: false
  } : false
});

async function createAdmin() {
  try {
    console.log('🔧 Création de l\'utilisateur admin...');

    // Hash du mot de passe "admin123"
    const adminPassword = await bcrypt.hash('admin123', 10);
    
    // Hash du mot de passe "user123" 
    const userPassword = await bcrypt.hash('user123', 10);

    // Créer l'admin
    await pool.query(
      `INSERT INTO users (email, password, name, role) 
       VALUES ($1, $2, $3, $4) 
       ON CONFLICT (email) DO UPDATE 
       SET password = $2, name = $3, role = $4`,
      ['admin@ecommerce.com', adminPassword, 'Administrateur', 'admin']
    );
    console.log('✅ Admin créé : admin@ecommerce.com / admin123');

    // Créer l'utilisateur test
    await pool.query(
      `INSERT INTO users (email, password, name, role) 
       VALUES ($1, $2, $3, $4) 
       ON CONFLICT (email) DO UPDATE 
       SET password = $2, name = $3, role = $4`,
      ['user@ecommerce.com', userPassword, 'Utilisateur Test', 'user']
    );
    console.log('✅ Utilisateur créé : user@ecommerce.com / user123');

    console.log('\n🎉 Comptes de test créés avec succès !');
    
    await pool.end();
    process.exit(0);

  } catch (error) {
    console.error('❌ Erreur:', error.message);
    await pool.end();
    process.exit(1);
  }
}

// Exécuter le script
createAdmin();
