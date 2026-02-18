-- Script de création de la base de données et des tables pour l'application E-commerce
-- À exécuter avec psql ou via un client PostgreSQL

-- Créer la base de données (si nécessaire)
-- CREATE DATABASE ecommerce_db;

-- Se connecter à la base de données
-- \c ecommerce_db;

-- ============================================
-- Table: users
-- Stocke les informations des utilisateurs
-- ============================================
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL, -- Hash bcrypt
  name VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'user', -- 'user' ou 'admin'
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index sur email pour une recherche rapide lors de la connexion
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);

-- ============================================
-- Table: products
-- Stocke les informations des produits
-- ============================================
CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  stock INTEGER NOT NULL DEFAULT 0,
  category VARCHAR(100),
  image_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index sur category pour filtrer par catégorie
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);

-- Index sur name pour recherche
CREATE INDEX IF NOT EXISTS idx_products_name ON products(name);

-- ============================================
-- Table: orders
-- Stocke les commandes des utilisateurs
-- ============================================
CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  total_amount DECIMAL(10, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending', -- pending, processing, shipped, delivered, cancelled
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index sur user_id pour récupérer rapidement les commandes d'un utilisateur
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);

-- Index sur status pour filtrer par statut
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);

-- Index sur created_at pour trier par date
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at DESC);

-- ============================================
-- Table: order_items
-- Stocke les articles de chaque commande
-- ============================================
CREATE TABLE IF NOT EXISTS order_items (
  id SERIAL PRIMARY KEY,
  order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
  quantity INTEGER NOT NULL,
  price DECIMAL(10, 2) NOT NULL, -- Prix au moment de l'achat
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index sur order_id pour récupérer les articles d'une commande
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);

-- Index sur product_id pour les statistiques de ventes
CREATE INDEX IF NOT EXISTS idx_order_items_product_id ON order_items(product_id);

-- ============================================
-- Données de test
-- ============================================

-- IMPORTANT : Pour créer les utilisateurs de test avec les bons mots de passe,
-- exécutez le script : node scripts/create-admin.js
-- 
-- Cela créera :
-- - admin@ecommerce.com / admin123 (role: admin)
-- - user@ecommerce.com / user123 (role: user)

-- ============================================
-- Insertion de +1000 produits
-- ============================================

-- Catégories de produits
DO $$
DECLARE
  categories TEXT[] := ARRAY['Électronique', 'Vêtements', 'Livres', 'Maison & Jardin', 'Sports', 'Jouets', 'Beauté', 'Alimentation', 'Informatique', 'Automobile'];
  cat TEXT;
  i INTEGER;
  product_name TEXT;
  base_price DECIMAL;
BEGIN
  -- Générer 1200 produits répartis dans différentes catégories
  FOR i IN 1..1200 LOOP
    -- Sélectionner une catégorie aléatoire
    cat := categories[1 + floor(random() * array_length(categories, 1))];
    
    -- Générer un nom de produit
    product_name := cat || ' Premium ' || i;
    
    -- Générer un prix aléatoire entre 10 et 500 euros
    base_price := (random() * 490 + 10)::DECIMAL(10,2);
    
    -- Insérer le produit
    INSERT INTO products (name, description, price, stock, category)
    VALUES (
      product_name,
      'Description détaillée du produit ' || product_name || '. Produit de qualité supérieure avec garantie.',
      base_price,
      floor(random() * 200 + 10)::INTEGER, -- Stock entre 10 et 210
      cat
    );
  END LOOP;
END $$;

-- Afficher un message de confirmation
DO $$
BEGIN
  RAISE NOTICE 'Base de données créée avec succès!';
  RAISE NOTICE 'Utilisateur admin: admin@ecommerce.com / admin123';
  RAISE NOTICE 'Utilisateur test: user@ecommerce.com / user123';
  RAISE NOTICE 'Nombre de produits: %', (SELECT COUNT(*) FROM products);
END $$;
