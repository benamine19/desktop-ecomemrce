/**
 * Script d'insertion massive de données pour Big Data
 * Insère 6000 produits, 1000 utilisateurs, 3000 commandes
 * 
 * Usage: node scripts/insert-big-data.js
 */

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
  // SSL pour Railway ou autres services cloud
  ssl: process.env.DB_HOST !== 'localhost' ? { rejectUnauthorized: false } : false,
  connectionTimeoutMillis: 30000, // 30 secondes pour Big Data
});

async function insertBigData() {
  const client = await pool.connect();
  
  try {
    console.log('\n╔══════════════════════════════════════════════════════════╗');
    console.log('║     INSERTION MASSIVE DE DONNÉES - BIG DATA MODULE       ║');
    console.log('╚══════════════════════════════════════════════════════════╝\n');
    
    console.log('📡 Connexion à la base de données...');
    console.log(`   Host: ${process.env.DB_HOST}`);
    console.log(`   Database: ${process.env.DB_NAME}`);
    console.log(`   User: ${process.env.DB_USER}\n`);
    
    // Lire le fichier SQL d'insertion massive
    const sqlFilePath = path.join(__dirname, '..', 'database', 'insert-big-data.sql');
    console.log('📄 Lecture du script SQL:', sqlFilePath);
    
    if (!fs.existsSync(sqlFilePath)) {
      throw new Error('Fichier insert-big-data.sql introuvable!');
    }
    
    const sqlScript = fs.readFileSync(sqlFilePath, 'utf8');
    
    console.log('\n⏳ Début de l\'insertion massive...');
    console.log('   ⚠️  Cela peut prendre 2-5 minutes selon votre machine\n');
    
    const startTime = Date.now();
    
    // Exécuter le script SQL
    await client.query(sqlScript);
    
    const endTime = Date.now();
    const duration = ((endTime - startTime) / 1000).toFixed(2);
    
    // Récupérer les statistiques
    const statsQuery = `
      SELECT 
        (SELECT COUNT(*) FROM users) as users,
        (SELECT COUNT(*) FROM products) as products,
        (SELECT COUNT(*) FROM orders) as orders,
        (SELECT COUNT(*) FROM order_items) as order_items,
        (SELECT COALESCE(SUM(total_amount), 0) FROM orders WHERE status != 'cancelled') as revenue
    `;
    
    const result = await client.query(statsQuery);
    const stats = result.rows[0];
    
    console.log('\n╔══════════════════════════════════════════════════════════╗');
    console.log('║              ✅ INSERTION RÉUSSIE!                       ║');
    console.log('╚══════════════════════════════════════════════════════════╝\n');
    
    console.log('📊 STATISTIQUES DE LA BASE DE DONNÉES:');
    console.log('   ┌─────────────────────────────────────────────┐');
    console.log(`   │ 👥 Utilisateurs      : ${String(stats.users).padEnd(18)} │`);
    console.log(`   │ 📦 Produits          : ${String(stats.products).padEnd(18)} │`);
    console.log(`   │ 🛒 Commandes         : ${String(stats.orders).padEnd(18)} │`);
    console.log(`   │ 📋 Articles vendus   : ${String(stats.order_items).padEnd(18)} │`);
    console.log(`   │ 💰 Revenu total      : ${String(parseFloat(stats.revenue).toFixed(2) + ' €').padEnd(18)} │`);
    console.log('   └─────────────────────────────────────────────┘');
    console.log(`\n   📈 TOTAL DE LIGNES   : ${parseInt(stats.users) + parseInt(stats.products) + parseInt(stats.orders) + parseInt(stats.order_items)}`);
    console.log(`   ⏱️  TEMPS D'EXÉCUTION : ${duration} secondes\n`);
    
    console.log('═══════════════════════════════════════════════════════════');
    console.log('  🎉 Parfait pour votre module Big Data!');
    console.log('  🚀 Vous pouvez maintenant lancer l\'application');
    console.log('═══════════════════════════════════════════════════════════\n');
    
  } catch (error) {
    console.error('\n❌ ERREUR lors de l\'insertion:', error.message);
    console.error('\n💡 Vérifications à faire:');
    console.error('   1. PostgreSQL est bien démarré (ouvrez pgAdmin)');
    console.error('   2. La base de données existe (ecommerce_db)');
    console.error('   3. Les tables sont créées (lancez: npm run init)');
    console.error('   4. Le fichier .env est bien configuré');
    console.error('   5. Les credentials (user/password) sont corrects\n');
    throw error;
  } finally {
    client.release();
    await pool.end();
  }
}

// Exécuter le script
console.log('🚀 Démarrage du script d\'insertion Big Data...\n');

insertBigData()
  .then(() => {
    console.log('✅ Script terminé avec succès!\n');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n💥 Échec du script:', error.message);
    process.exit(1);
  });
