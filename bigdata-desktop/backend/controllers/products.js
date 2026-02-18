// Controller pour la gestion des produits
const { verifyToken } = require('./auth');

/**
 * Récupérer tous les produits avec pagination
 * GET /api/products?page=1&limit=20
 */
exports.getAllProducts = async (req, res) => {
  const db = req.app.locals.db;
  
  // Paramètres de pagination (avec des valeurs par défaut)
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const offset = (page - 1) * limit;

  // Paramètre de recherche optionnel
  const searchQuery = req.query.search || '';

  try {
    // Compter le nombre total de produits
    let countQuery = 'SELECT COUNT(*) FROM products WHERE 1=1';
    let queryParams = [];
    
    if (searchQuery) {
      countQuery += ' AND (name ILIKE $1 OR description ILIKE $1)';
      queryParams.push(`%${searchQuery}%`);
    }

    const countResult = await db.query(countQuery, queryParams);
    const totalProducts = parseInt(countResult.rows[0].count);
    const totalPages = Math.ceil(totalProducts / limit);

    // Récupérer les produits avec pagination
    let productsQuery = `
      SELECT id, name, description, price, stock, category, image_url, created_at 
      FROM products 
      WHERE 1=1
    `;

    queryParams = [];
    if (searchQuery) {
      productsQuery += ' AND (name ILIKE $1 OR description ILIKE $1)';
      queryParams.push(`%${searchQuery}%`);
      productsQuery += ` ORDER BY name LIMIT $2 OFFSET $3`;
      queryParams.push(limit, offset);
    } else {
      productsQuery += ` ORDER BY id LIMIT $1 OFFSET $2`;
      queryParams.push(limit, offset);
    }

    const result = await db.query(productsQuery, queryParams);

    console.log(`✅ ${result.rows.length} produits récupérés (page ${page}/${totalPages})`);

    res.json({
      products: result.rows,
      pagination: {
        currentPage: page,
        totalPages: totalPages,
        totalProducts: totalProducts,
        limit: limit,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1
      }
    });

  } catch (error) {
    console.error('❌ Erreur lors de la récupération des produits:', error);
    res.status(500).json({ error: 'Erreur lors de la récupération des produits' });
  }
};

/**
 * Récupérer un produit par son ID
 * GET /api/products/:id
 */
exports.getProductById = async (req, res) => {
  const db = req.app.locals.db;
  const productId = req.params.id;

  try {
    const result = await db.query(
      'SELECT id, name, description, price, stock, category, image_url, created_at FROM products WHERE id = $1',
      [productId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Produit non trouvé' });
    }

    console.log(`✅ Produit récupéré: ${result.rows[0].name}`);

    res.json({ product: result.rows[0] });

  } catch (error) {
    console.error('❌ Erreur lors de la récupération du produit:', error);
    res.status(500).json({ error: 'Erreur lors de la récupération du produit' });
  }
};

/**
 * Récupérer les catégories de produits
 * GET /api/products/categories
 */
exports.getCategories = async (req, res) => {
  const db = req.app.locals.db;

  try {
    const result = await db.query(
      'SELECT DISTINCT category, COUNT(*) as count FROM products GROUP BY category ORDER BY category'
    );

    console.log(`✅ ${result.rows.length} catégories récupérées`);

    res.json({ categories: result.rows });

  } catch (error) {
    console.error('❌ Erreur lors de la récupération des catégories:', error);
    res.status(500).json({ error: 'Erreur lors de la récupération des catégories' });
  }
};

/**
 * Créer un nouveau produit (admin uniquement)
 * POST /api/products
 */
exports.createProduct = async (req, res) => {
  const db = req.app.locals.db;
  const { name, description, price, stock, category, image_url } = req.body;

  try {
    // Validation des données
    if (!name || !price || stock === undefined) {
      return res.status(400).json({ error: 'Nom, prix et stock sont requis' });
    }

    const result = await db.query(
      `INSERT INTO products (name, description, price, stock, category, image_url) 
       VALUES ($1, $2, $3, $4, $5, $6) 
       RETURNING id, name, description, price, stock, category, image_url, created_at`,
      [name, description || '', price, stock, category || 'Général', image_url || null]
    );

    console.log(`✅ Nouveau produit créé: ${result.rows[0].name}`);

    res.status(201).json({
      message: 'Produit créé avec succès',
      product: result.rows[0]
    });

  } catch (error) {
    console.error('❌ Erreur lors de la création du produit:', error);
    res.status(500).json({ error: 'Erreur lors de la création du produit' });
  }
};

/**
 * Mettre à jour un produit (admin uniquement)
 * PUT /api/products/:id
 */
exports.updateProduct = async (req, res) => {
  const db = req.app.locals.db;
  const productId = req.params.id;
  const { name, description, price, stock, category, image_url } = req.body;

  try {
    // Construire la requête de mise à jour dynamiquement
    const updates = [];
    const values = [];
    let paramCount = 1;

    if (name !== undefined) {
      updates.push(`name = $${paramCount++}`);
      values.push(name);
    }
    if (description !== undefined) {
      updates.push(`description = $${paramCount++}`);
      values.push(description);
    }
    if (price !== undefined) {
      updates.push(`price = $${paramCount++}`);
      values.push(price);
    }
    if (stock !== undefined) {
      updates.push(`stock = $${paramCount++}`);
      values.push(stock);
    }
    if (category !== undefined) {
      updates.push(`category = $${paramCount++}`);
      values.push(category);
    }
    if (image_url !== undefined) {
      updates.push(`image_url = $${paramCount++}`);
      values.push(image_url);
    }

    if (updates.length === 0) {
      return res.status(400).json({ error: 'Aucune donnée à mettre à jour' });
    }

    values.push(productId);

    const result = await db.query(
      `UPDATE products SET ${updates.join(', ')} WHERE id = $${paramCount} 
       RETURNING id, name, description, price, stock, category, image_url, created_at`,
      values
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Produit non trouvé' });
    }

    console.log(`✅ Produit mis à jour: ${result.rows[0].name}`);

    res.json({
      message: 'Produit mis à jour avec succès',
      product: result.rows[0]
    });

  } catch (error) {
    console.error('❌ Erreur lors de la mise à jour du produit:', error);
    res.status(500).json({ error: 'Erreur lors de la mise à jour du produit' });
  }
};

/**
 * Supprimer un produit (admin uniquement)
 * DELETE /api/products/:id
 */
exports.deleteProduct = async (req, res) => {
  const db = req.app.locals.db;
  const productId = req.params.id;

  try {
    const result = await db.query(
      'DELETE FROM products WHERE id = $1 RETURNING name',
      [productId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Produit non trouvé' });
    }

    console.log(`✅ Produit supprimé: ${result.rows[0].name}`);

    res.json({ message: 'Produit supprimé avec succès' });

  } catch (error) {
    console.error('❌ Erreur lors de la suppression du produit:', error);
    res.status(500).json({ error: 'Erreur lors de la suppression du produit' });
  }
};
