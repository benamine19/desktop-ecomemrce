// Script pour initialiser la base de données Railway avec schema.sql
// Usage: node scripts/init-database.js

const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');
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

async function initDatabase() {
  console.log('🚀 Initialisation de la base de données Railway...\n');

  try {
    // Lire le fichier schema.sql
    const schemaPath = path.join(__dirname, '../database/schema.sql');
    console.log(`📄 Lecture du fichier: ${schemaPath}`);
    
    if (!fs.existsSync(schemaPath)) {
      throw new Error('Fichier schema.sql non trouvé !');
    }

    const schema = fs.readFileSync(schemaPath, 'utf8');
    console.log('✅ Fichier schema.sql chargé\n');

    // Se connecter à la base de données
    console.log('🔌 Connexion à Railway...');
    const client = await pool.connect();
    console.log('✅ Connecté à Railway\n');

    // Exécuter le schéma
    console.log('⏳ Exécution du schéma SQL...');
    console.log('   - Création des tables');
    console.log('   - Création des index');
    console.log('   - Insertion de 1200+ produits');
    console.log('   Cela peut prendre quelques secondes...\n');

    await client.query(schema);

    console.log('✅ Schéma exécuté avec succès !\n');

    // Vérifier les tables créées
    const tablesResult = await client.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
      ORDER BY table_name
    `);

    console.log('📊 Tables créées:');
    tablesResult.rows.forEach(row => {
      console.log(`   ✓ ${row.table_name}`);
    });

    // Compter les produits
    const productsCount = await client.query('SELECT COUNT(*) FROM products');
    console.log(`\n🛍️  Produits insérés: ${productsCount.rows[0].count}`);

    client.release();

    console.log('\n🎉 Base de données initialisée avec succès !');
    console.log('\n📝 Prochaine étape: npm run setup (pour créer les utilisateurs)');

    await pool.end();
    process.exit(0);

  } catch (error) {
    console.error('\n❌ Erreur lors de l\'initialisation:', error.message);
    console.error('\n💡 Vérifiez que:');
    console.error('   - Le fichier .env contient les bonnes informations Railway');
    console.error('   - Votre connexion internet fonctionne');
    console.error('   - Le service Railway est actif');
    
    await pool.end();
    process.exit(1);
  }
}

// Exécuter le script
initDatabase();
