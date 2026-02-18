-- ============================================
-- SCRIPT D'INSERTION MASSIVE DE DONNÉES
-- Pour le module Big Data
-- ============================================
-- Ce script insère :
-- - 6000 produits
-- - 1000 utilisateurs
-- - 3000 commandes
-- - ~9000 articles de commandes
-- TOTAL : ~19000 lignes de données
-- ============================================

-- Supprimer les données existantes (optionnel)
-- TRUNCATE TABLE order_items, orders, products, users RESTART IDENTITY CASCADE;

-- ============================================
-- INSERTION DE 6000 PRODUITS
-- ============================================
DO $$
DECLARE
  categories TEXT[] := ARRAY[
    'Électronique', 'Ordinateurs', 'Smartphones', 'Tablettes', 'Audio', 
    'Vêtements Homme', 'Vêtements Femme', 'Chaussures', 'Accessoires', 
    'Livres', 'E-books', 'BD & Manga', 'Magazines',
    'Maison', 'Jardin', 'Décoration', 'Meubles', 'Électroménager',
    'Sports', 'Fitness', 'Camping', 'Vélos',
    'Jouets', 'Jeux de société', 'Figurines', 'Puzzles',
    'Beauté', 'Maquillage', 'Parfums', 'Soins',
    'Alimentation', 'Épicerie', 'Boissons', 'Bio',
    'Informatique', 'Gaming', 'Bureautique', 'Réseaux',
    'Automobile', 'Moto', 'Pièces Auto', 'Accessoires Auto',
    'Musique', 'Instruments', 'Vinyles', 'CD',
    'Films', 'DVD', 'Blu-ray', 'Streaming',
    'Santé', 'Bien-être', 'Vitamines', 'Médical'
  ];
  
  prefixes TEXT[] := ARRAY[
    'Premium', 'Deluxe', 'Ultra', 'Pro', 'Master', 
    'Elite', 'Super', 'Mega', 'Top', 'Best', 
    'Smart', 'Eco', 'Bio', 'Classic', 'Modern',
    'Digital', 'Wireless', 'Compact', 'Portable', 'Universal',
    'Advanced', 'Professional', 'Standard', 'Essential', 'Ultimate'
  ];
  
  suffixes TEXT[] := ARRAY[
    'Plus', 'Max', 'Pro', 'Expert', '2024', '2025', '2026',
    'Premium', 'Edition', 'Series', 'Collection', 'Special',
    'Limited', 'Exclusive', 'Advanced', 'Standard', 'Lite',
    'XL', 'Mini', 'HD', '4K', 'AI', 'Smart', 'Eco'
  ];
  
  brands TEXT[] := ARRAY[
    'TechPro', 'SmartLife', 'EcoStyle', 'PowerMax', 'UltraVision',
    'NeoTech', 'PrimeLine', 'MegaBrand', 'TopQuality', 'EliteChoice',
    'FutureGen', 'InnovatePro', 'QualityFirst', 'BestBuy', 'ValuePlus'
  ];
  
  cat TEXT;
  prefix TEXT;
  suffix TEXT;
  brand TEXT;
  i INTEGER;
  product_name TEXT;
  base_price DECIMAL;
  desc_text TEXT;
BEGIN
  RAISE NOTICE 'Début insertion de 6000 produits...';
  
  FOR i IN 1..6000 LOOP
    -- Sélection aléatoire
    cat := categories[1 + floor(random() * array_length(categories, 1))];
    prefix := prefixes[1 + floor(random() * array_length(prefixes, 1))];
    suffix := suffixes[1 + floor(random() * array_length(suffixes, 1))];
    brand := brands[1 + floor(random() * array_length(brands, 1))];
    
    -- Nom de produit varié
    product_name := brand || ' ' || cat || ' ' || prefix || ' #' || i || ' ' || suffix;
    
    -- Prix entre 5€ et 2999€
    base_price := (random() * 2994 + 5)::DECIMAL(10,2);
    
    -- Description variée
    desc_text := 'Produit ' || product_name || '. ' ||
                 'Marque: ' || brand || '. ' ||
                 'Catégorie: ' || cat || '. ' ||
                 'Caractéristiques: Haute qualité, garantie constructeur, livraison rapide. ' ||
                 'Référence: REF-' || i || '-' || LPAD(i::TEXT, 6, '0') || '. ' ||
                 'Disponible en stock limité.';
    
    -- Insertion
    INSERT INTO products (name, description, price, stock, category, created_at)
    VALUES (
      product_name,
      desc_text,
      base_price,
      floor(random() * 500 + 1)::INTEGER, -- Stock entre 1 et 500
      cat,
      CURRENT_TIMESTAMP - (random() * INTERVAL '365 days') -- Date aléatoire dernière année
    );
    
    -- Afficher progression tous les 1000 produits
    IF i % 1000 = 0 THEN
      RAISE NOTICE '  -> % produits insérés', i;
    END IF;
  END LOOP;
  
  RAISE NOTICE 'Terminé! 6000 produits insérés.';
END $$;

-- ============================================
-- INSERTION DE 1000 UTILISATEURS
-- ============================================
DO $$
DECLARE
  prenoms TEXT[] := ARRAY[
    'Jean', 'Marie', 'Pierre', 'Sophie', 'Luc', 'Julie', 'Paul', 'Emma',
    'Thomas', 'Sarah', 'Nicolas', 'Laura', 'Alexandre', 'Camille', 'David',
    'Léa', 'Julien', 'Chloé', 'Antoine', 'Manon', 'Maxime', 'Clara',
    'Lucas', 'Inès', 'Hugo', 'Zoé', 'Louis', 'Léna', 'Nathan', 'Jade',
    'Mathis', 'Alice', 'Tom', 'Lola', 'Raphaël', 'Mia', 'Arthur', 'Rose',
    'Théo', 'Luna', 'Gabriel', 'Lily', 'Mohamed', 'Fatima', 'Ahmed', 'Amina',
    'Adam', 'Yasmine', 'Karim', 'Nour', 'Hassan', 'Salma', 'Omar', 'Leila'
  ];
  
  noms TEXT[] := ARRAY[
    'Martin', 'Bernard', 'Dubois', 'Thomas', 'Robert', 'Richard', 'Petit',
    'Durand', 'Leroy', 'Moreau', 'Simon', 'Laurent', 'Lefebvre', 'Michel',
    'Garcia', 'David', 'Bertrand', 'Roux', 'Vincent', 'Fournier', 'Morel',
    'Girard', 'André', 'Lefèvre', 'Mercier', 'Dupont', 'Lambert', 'Bonnet',
    'François', 'Martinez', 'Legrand', 'Garnier', 'Faure', 'Rousseau',
    'Blanc', 'Guerin', 'Muller', 'Henry', 'Roussel', 'Nicolas', 'Perrin',
    'Morin', 'Mathieu', 'Clement', 'Gauthier', 'Dumont', 'Lopez', 'Fontaine'
  ];
  
  i INTEGER;
  prenom TEXT;
  nom TEXT;
  email TEXT;
  full_name TEXT;
  user_role TEXT;
  hashed_pass TEXT := '$2b$10$abcdefghijklmnopqrstuvwxyz1234567890ABCDEFGHIJKLMNOPQR'; -- Fake hash
BEGIN
  RAISE NOTICE 'Début insertion de 1000 utilisateurs...';
  
  FOR i IN 1..1000 LOOP
    -- Sélection aléatoire
    prenom := prenoms[1 + floor(random() * array_length(prenoms, 1))];
    nom := noms[1 + floor(random() * array_length(noms, 1))];
    full_name := prenom || ' ' || nom;
    
    -- Email unique
    email := lower(prenom) || '.' || lower(nom) || i || '@example.com';
    
    -- 95% users, 5% admins
    IF random() < 0.95 THEN
      user_role := 'user';
    ELSE
      user_role := 'admin';
    END IF;
    
    -- Insertion
    INSERT INTO users (email, password, name, role, created_at)
    VALUES (
      email,
      hashed_pass,
      full_name,
      user_role,
      CURRENT_TIMESTAMP - (random() * INTERVAL '730 days') -- Date aléatoire 2 dernières années
    );
    
    -- Afficher progression tous les 200 utilisateurs
    IF i % 200 = 0 THEN
      RAISE NOTICE '  -> % utilisateurs insérés', i;
    END IF;
  END LOOP;
  
  RAISE NOTICE 'Terminé! 1000 utilisateurs insérés.';
END $$;

-- ============================================
-- INSERTION DE 3000 COMMANDES + ORDER_ITEMS
-- ============================================
DO $$
DECLARE
  i INTEGER;
  user_count INTEGER;
  product_count INTEGER;
  random_user_id INTEGER;
  random_product_id INTEGER;
  random_quantity INTEGER;
  random_price DECIMAL;
  order_id INTEGER;
  items_count INTEGER;
  j INTEGER;
  order_total_amount DECIMAL;
  order_status TEXT;
  statuses TEXT[] := ARRAY['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
BEGIN
  -- Compter les utilisateurs et produits disponibles
  SELECT COUNT(*) INTO user_count FROM users;
  SELECT COUNT(*) INTO product_count FROM products;
  
  RAISE NOTICE 'Début insertion de 3000 commandes...';
  RAISE NOTICE 'Utilisateurs disponibles: %, Produits disponibles: %', user_count, product_count;
  
  FOR i IN 1..3000 LOOP
    -- Sélectionner un utilisateur aléatoire (ID réel depuis la table)
    SELECT id INTO random_user_id FROM users ORDER BY random() LIMIT 1;
    
    -- Statut aléatoire (70% delivered, 15% shipped, 10% processing, 5% autres)
    IF random() < 0.70 THEN
      order_status := 'delivered';
    ELSIF random() < 0.85 THEN
      order_status := 'shipped';
    ELSIF random() < 0.95 THEN
      order_status := 'processing';
    ELSE
      order_status := statuses[1 + floor(random() * array_length(statuses, 1))];
    END IF;
    
    -- Créer la commande (total_amount sera calculé après)
    INSERT INTO orders (user_id, total_amount, status, created_at)
    VALUES (
      random_user_id,
      0, -- Sera mis à jour après
      order_status,
      CURRENT_TIMESTAMP - (random() * INTERVAL '180 days') -- Commandes des 6 derniers mois
    )
    RETURNING id INTO order_id;
    
    -- Nombre d'articles dans la commande (entre 1 et 8)
    items_count := floor(random() * 7 + 1);
    order_total_amount := 0;
    
    -- Insérer les articles de la commande
    FOR j IN 1..items_count LOOP
      -- Produit aléatoire (ID réel depuis la table)
      SELECT id, price INTO random_product_id, random_price FROM products ORDER BY random() LIMIT 1;
      
      -- Quantité aléatoire (1 à 5)
      random_quantity := floor(random() * 4 + 1);
      
      -- Insérer l'article
      INSERT INTO order_items (order_id, product_id, quantity, price)
      VALUES (
        order_id,
        random_product_id,
        random_quantity,
        random_price
      );
      
      -- Ajouter au total
      order_total_amount := order_total_amount + (random_price * random_quantity);
    END LOOP;
    
    -- Mettre à jour le montant total de la commande
    UPDATE orders SET total_amount = order_total_amount WHERE id = order_id;
    
    -- Afficher progression tous les 500 commandes
    IF i % 500 = 0 THEN
      RAISE NOTICE '  -> % commandes insérées', i;
    END IF;
  END LOOP;
  
  RAISE NOTICE 'Terminé! 3000 commandes insérées.';
END $$;

-- ============================================
-- STATISTIQUES FINALES
-- ============================================
DO $$
DECLARE
  total_users INTEGER;
  total_products INTEGER;
  total_orders INTEGER;
  total_order_items INTEGER;
  total_revenue DECIMAL;
BEGIN
  SELECT COUNT(*) INTO total_users FROM users;
  SELECT COUNT(*) INTO total_products FROM products;
  SELECT COUNT(*) INTO total_orders FROM orders;
  SELECT COUNT(*) INTO total_order_items FROM order_items;
  SELECT COALESCE(SUM(total_amount), 0) INTO total_revenue FROM orders WHERE status != 'cancelled';
  
  RAISE NOTICE '';
  RAISE NOTICE '═══════════════════════════════════════════';
  RAISE NOTICE '       INSERTION TERMINÉE AVEC SUCCÈS       ';
  RAISE NOTICE '═══════════════════════════════════════════';
  RAISE NOTICE '';
  RAISE NOTICE '📊 STATISTIQUES DE LA BASE DE DONNÉES:';
  RAISE NOTICE '   👥 Utilisateurs     : %', total_users;
  RAISE NOTICE '   📦 Produits         : %', total_products;
  RAISE NOTICE '   🛒 Commandes        : %', total_orders;
  RAISE NOTICE '   📋 Articles vendus  : %', total_order_items;
  RAISE NOTICE '   💰 Revenu total     : % €', ROUND(total_revenue, 2);
  RAISE NOTICE '';
  RAISE NOTICE '   📈 TOTAL LIGNES     : %', (total_users + total_products + total_orders + total_order_items);
  RAISE NOTICE '';
  RAISE NOTICE '═══════════════════════════════════════════';
  RAISE NOTICE ' Parfait pour un projet Big Data! 🚀';
  RAISE NOTICE '═══════════════════════════════════════════';
END $$;

-- ============================================
-- VÉRIFICATION DES INDEX
-- ============================================
-- Les index créés dans schema.sql permettent
-- des requêtes rapides même avec autant de données:
-- - idx_users_email
-- - idx_products_category
-- - idx_products_name
-- - idx_orders_user_id
-- - idx_orders_status
-- - idx_orders_created_at
-- - idx_order_items_order_id
-- - idx_order_items_product_id
