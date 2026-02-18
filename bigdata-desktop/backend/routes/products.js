// Routes pour les produits
const express = require('express');
const router = express.Router();
const productsController = require('../controllers/products');
const { verifyToken, verifyAdmin } = require('../controllers/auth');

/**
 * GET /api/products
 * Récupérer tous les produits avec pagination
 * Query params: page, limit, search
 * Accessible à tous (pas d'authentification requise)
 */
router.get('/', productsController.getAllProducts);

/**
 * GET /api/products/categories
 * Récupérer toutes les catégories de produits
 * Accessible à tous
 */
router.get('/categories', productsController.getCategories);

/**
 * GET /api/products/:id
 * Récupérer un produit par son ID
 * Accessible à tous
 */
router.get('/:id', productsController.getProductById);

/**
 * POST /api/products
 * Créer un nouveau produit
 * Body: { name, description, price, stock, category, image_url }
 * Admin uniquement
 */
router.post('/', verifyToken, verifyAdmin, productsController.createProduct);

/**
 * PUT /api/products/:id
 * Mettre à jour un produit
 * Body: { name, description, price, stock, category, image_url }
 * Admin uniquement
 */
router.put('/:id', verifyToken, verifyAdmin, productsController.updateProduct);

/**
 * DELETE /api/products/:id
 * Supprimer un produit
 * Admin uniquement
 */
router.delete('/:id', verifyToken, verifyAdmin, productsController.deleteProduct);

module.exports = router;
