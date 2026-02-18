// Routes pour les commandes
const express = require('express');
const router = express.Router();
const ordersController = require('../controllers/orders');
const { verifyToken, verifyAdmin } = require('../controllers/auth');

/**
 * POST /api/orders
 * Créer une nouvelle commande
 * Body: { items: [{product_id, quantity}] }
 * Utilisateur authentifié requis
 */
router.post('/', verifyToken, ordersController.createOrder);

/**
 * GET /api/orders
 * Récupérer toutes les commandes de l'utilisateur connecté
 * Utilisateur authentifié requis
 */
router.get('/', verifyToken, ordersController.getUserOrders);

/**
 * GET /api/orders/:id
 * Récupérer une commande spécifique par son ID
 * Utilisateur authentifié requis (doit être le propriétaire ou admin)
 */
router.get('/:id', verifyToken, ordersController.getOrderById);

/**
 * GET /api/orders/admin/all
 * Récupérer toutes les commandes (admin uniquement)
 */
router.get('/admin/all', verifyToken, verifyAdmin, ordersController.getAllOrders);

/**
 * GET /api/orders/admin/statistics
 * Récupérer les statistiques des commandes (admin uniquement)
 */
router.get('/admin/statistics', verifyToken, verifyAdmin, ordersController.getOrderStatistics);

/**
 * GET /api/orders/admin/user/:userId
 * Récupérer l'historique des commandes d'un utilisateur spécifique (admin uniquement)
 */
router.get('/admin/user/:userId', verifyToken, verifyAdmin, ordersController.getUserOrderHistory);

/**
 * PATCH /api/orders/:id/status
 * Mettre à jour le statut d'une commande (admin uniquement)
 * Body: { status }
 */
router.patch('/:id/status', verifyToken, verifyAdmin, ordersController.updateOrderStatus);

module.exports = router;
