// Controller pour la gestion des commandes

/**
 * Créer une nouvelle commande
 * POST /api/orders
 * Body: { items: [{product_id, quantity, price}] }
 */
exports.createOrder = async (req, res) => {
  const db = req.app.locals.db;
  const userId = req.user.userId; // Récupéré du token JWT via middleware
  const { items } = req.body;

  // Validation des données
  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Au moins un article est requis' });
  }

  // Démarrer une transaction pour assurer la cohérence des données
  const client = await db.connect();

  try {
    await client.query('BEGIN');

    // Calculer le total et vérifier le stock pour chaque article
    let totalAmount = 0;
    const orderItems = [];

    for (const item of items) {
      const { product_id, quantity } = item;

      if (!product_id || !quantity || quantity <= 0) {
        throw new Error('product_id et quantity valides requis pour chaque article');
      }

      // Vérifier que le produit existe et a assez de stock
      const productResult = await client.query(
        'SELECT id, name, price, stock FROM products WHERE id = $1',
        [product_id]
      );

      if (productResult.rows.length === 0) {
        throw new Error(`Produit ${product_id} non trouvé`);
      }

      const product = productResult.rows[0];

      if (product.stock < quantity) {
        throw new Error(`Stock insuffisant pour ${product.name} (disponible: ${product.stock}, demandé: ${quantity})`);
      }

      // Mettre à jour le stock
      await client.query(
        'UPDATE products SET stock = stock - $1 WHERE id = $2',
        [quantity, product_id]
      );

      totalAmount += product.price * quantity;
      orderItems.push({
        product_id: product.id,
        product_name: product.name,
        quantity: quantity,
        price: product.price
      });
    }

    // Créer la commande
    const orderResult = await client.query(
      'INSERT INTO orders (user_id, total_amount, status) VALUES ($1, $2, $3) RETURNING id, user_id, total_amount, status, created_at',
      [userId, totalAmount, 'pending']
    );

    const order = orderResult.rows[0];

    // Créer les order_items
    for (const item of orderItems) {
      await client.query(
        'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES ($1, $2, $3, $4)',
        [order.id, item.product_id, item.quantity, item.price]
      );
    }

    // Valider la transaction
    await client.query('COMMIT');

    console.log(`✅ Commande créée: #${order.id} pour utilisateur ${userId} (${totalAmount}€)`);

    res.status(201).json({
      message: 'Commande créée avec succès',
      order: {
        ...order,
        items: orderItems
      }
    });

  } catch (error) {
    // Annuler la transaction en cas d'erreur
    await client.query('ROLLBACK');
    console.error('❌ Erreur lors de la création de la commande:', error);
    res.status(400).json({ error: error.message || 'Erreur lors de la création de la commande' });

  } finally {
    client.release();
  }
};

/**
 * Récupérer toutes les commandes de l'utilisateur connecté
 * GET /api/orders
 */
exports.getUserOrders = async (req, res) => {
  const db = req.app.locals.db;
  const userId = req.user.userId;

  try {
    // Récupérer toutes les commandes de l'utilisateur
    const ordersResult = await db.query(
      `SELECT id, user_id, total_amount, status, created_at 
       FROM orders 
       WHERE user_id = $1 
       ORDER BY created_at DESC`,
      [userId]
    );

    const orders = ordersResult.rows;

    // Pour chaque commande, récupérer les articles
    for (let order of orders) {
      const itemsResult = await db.query(
        `SELECT oi.id, oi.product_id, p.name as product_name, oi.quantity, oi.price 
         FROM order_items oi
         JOIN products p ON oi.product_id = p.id
         WHERE oi.order_id = $1`,
        [order.id]
      );
      order.items = itemsResult.rows;
    }

    console.log(`✅ ${orders.length} commandes récupérées pour utilisateur ${userId}`);

    res.json({ orders });

  } catch (error) {
    console.error('❌ Erreur lors de la récupération des commandes:', error);
    res.status(500).json({ error: 'Erreur lors de la récupération des commandes' });
  }
};

/**
 * Récupérer une commande spécifique par son ID
 * GET /api/orders/:id
 */
exports.getOrderById = async (req, res) => {
  const db = req.app.locals.db;
  const userId = req.user.userId;
  const orderId = req.params.id;

  try {
    // Récupérer la commande
    const orderResult = await db.query(
      'SELECT id, user_id, total_amount, status, created_at FROM orders WHERE id = $1',
      [orderId]
    );

    if (orderResult.rows.length === 0) {
      return res.status(404).json({ error: 'Commande non trouvée' });
    }

    const order = orderResult.rows[0];

    // Vérifier que la commande appartient à l'utilisateur (sauf si admin)
    if (order.user_id !== userId && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Accès non autorisé à cette commande' });
    }

    // Récupérer les articles de la commande
    const itemsResult = await db.query(
      `SELECT oi.id, oi.product_id, p.name as product_name, oi.quantity, oi.price 
       FROM order_items oi
       JOIN products p ON oi.product_id = p.id
       WHERE oi.order_id = $1`,
      [orderId]
    );

    order.items = itemsResult.rows;

    console.log(`✅ Commande #${orderId} récupérée`);

    res.json({ order });

  } catch (error) {
    console.error('❌ Erreur lors de la récupération de la commande:', error);
    res.status(500).json({ error: 'Erreur lors de la récupération de la commande' });
  }
};

/**
 * Récupérer toutes les commandes (admin uniquement)
 * GET /api/orders/admin/all
 */
exports.getAllOrders = async (req, res) => {
  const db = req.app.locals.db;

  try {
    // Récupérer toutes les commandes avec les informations utilisateur
    const ordersResult = await db.query(
      `SELECT o.id, o.user_id, u.name as user_name, u.email as user_email, 
              o.total_amount, o.status, o.created_at
       FROM orders o
       JOIN users u ON o.user_id = u.id
       ORDER BY o.created_at DESC`
    );

    const orders = ordersResult.rows;

    // Pour chaque commande, récupérer les articles
    for (let order of orders) {
      const itemsResult = await db.query(
        `SELECT oi.id, oi.product_id, p.name as product_name, oi.quantity, oi.price 
         FROM order_items oi
         JOIN products p ON oi.product_id = p.id
         WHERE oi.order_id = $1`,
        [order.id]
      );
      order.items = itemsResult.rows;
    }

    console.log(`✅ ${orders.length} commandes récupérées (admin)`);

    res.json({ orders });

  } catch (error) {
    console.error('❌ Erreur lors de la récupération des commandes:', error);
    res.status(500).json({ error: 'Erreur lors de la récupération des commandes' });
  }
};

/**
 * Récupérer les statistiques des commandes (admin uniquement)
 * GET /api/orders/admin/statistics
 */
exports.getOrderStatistics = async (req, res) => {
  const db = req.app.locals.db;

  try {
    // Statistiques globales
    const globalStats = await db.query(`
      SELECT 
        COUNT(*) as total_orders,
        SUM(total_amount) as total_revenue,
        AVG(total_amount) as average_order_value
      FROM orders
    `);

    // Top 10 des produits les plus vendus
    const topProducts = await db.query(`
      SELECT 
        p.id, 
        p.name, 
        SUM(oi.quantity) as total_sold,
        SUM(oi.quantity * oi.price) as revenue
      FROM order_items oi
      JOIN products p ON oi.product_id = p.id
      GROUP BY p.id, p.name
      ORDER BY total_sold DESC
      LIMIT 10
    `);

    // Top 10 des clients par montant dépensé
    const topCustomers = await db.query(`
      SELECT 
        u.id,
        u.name,
        u.email,
        COUNT(o.id) as total_orders,
        SUM(o.total_amount) as total_spent
      FROM users u
      JOIN orders o ON u.id = o.user_id
      GROUP BY u.id, u.name, u.email
      ORDER BY total_spent DESC
      LIMIT 10
    `);

    // Commandes par statut
    const ordersByStatus = await db.query(`
      SELECT status, COUNT(*) as count
      FROM orders
      GROUP BY status
    `);

    console.log('✅ Statistiques récupérées');

    res.json({
      global: globalStats.rows[0],
      topProducts: topProducts.rows,
      topCustomers: topCustomers.rows,
      ordersByStatus: ordersByStatus.rows
    });

  } catch (error) {
    console.error('❌ Erreur lors de la récupération des statistiques:', error);
    res.status(500).json({ error: 'Erreur lors de la récupération des statistiques' });
  }
};

/**
 * Récupérer l'historique des commandes d'un utilisateur spécifique (admin uniquement)
 * GET /api/orders/admin/user/:userId
 */
exports.getUserOrderHistory = async (req, res) => {
  const db = req.app.locals.db;
  const targetUserId = req.params.userId;

  try {
    // Récupérer les informations de l'utilisateur
    const userResult = await db.query(
      'SELECT id, name, email FROM users WHERE id = $1',
      [targetUserId]
    );

    if (userResult.rows.length === 0) {
      return res.status(404).json({ error: 'Utilisateur non trouvé' });
    }

    const user = userResult.rows[0];

    // Récupérer toutes les commandes de cet utilisateur
    const ordersResult = await db.query(
      `SELECT id, user_id, total_amount, status, created_at 
       FROM orders 
       WHERE user_id = $1 
       ORDER BY created_at DESC`,
      [targetUserId]
    );

    const orders = ordersResult.rows;

    // Pour chaque commande, récupérer les articles
    for (let order of orders) {
      const itemsResult = await db.query(
        `SELECT oi.id, oi.product_id, p.name as product_name, oi.quantity, oi.price 
         FROM order_items oi
         JOIN products p ON oi.product_id = p.id
         WHERE oi.order_id = $1`,
        [order.id]
      );
      order.items = itemsResult.rows;
    }

    // Calculer le total dépensé
    const totalSpent = orders.reduce((sum, order) => sum + parseFloat(order.total_amount), 0);

    console.log(`✅ Historique de ${orders.length} commandes récupéré pour utilisateur ${targetUserId}`);

    res.json({
      user,
      totalOrders: orders.length,
      totalSpent: totalSpent,
      orders
    });

  } catch (error) {
    console.error('❌ Erreur lors de la récupération de l\'historique:', error);
    res.status(500).json({ error: 'Erreur lors de la récupération de l\'historique' });
  }
};

/**
 * Mettre à jour le statut d'une commande (admin uniquement)
 * PATCH /api/orders/:id/status
 */
exports.updateOrderStatus = async (req, res) => {
  const db = req.app.locals.db;
  const orderId = req.params.id;
  const { status } = req.body;

  // Statuts valides
  const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];

  try {
    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({ 
        error: 'Statut invalide',
        validStatuses 
      });
    }

    const result = await db.query(
      'UPDATE orders SET status = $1 WHERE id = $2 RETURNING id, user_id, total_amount, status, created_at',
      [status, orderId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Commande non trouvée' });
    }

    console.log(`✅ Statut de la commande #${orderId} mis à jour: ${status}`);

    res.json({
      message: 'Statut mis à jour avec succès',
      order: result.rows[0]
    });

  } catch (error) {
    console.error('❌ Erreur lors de la mise à jour du statut:', error);
    res.status(500).json({ error: 'Erreur lors de la mise à jour du statut' });
  }
};
