// Routes pour l'authentification
const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth');

/**
 * POST /api/auth/register
 * Inscription d'un nouvel utilisateur
 * Body: { email, password, name }
 */
router.post('/register', authController.register);

/**
 * POST /api/auth/login
 * Connexion d'un utilisateur existant
 * Body: { email, password }
 * Retourne: { user, token }
 */
router.post('/login', authController.login);

/**
 * GET /api/auth/verify
 * Vérifier si le token est valide
 * Header: Authorization: Bearer <token>
 */
router.get('/verify', authController.verifyToken, (req, res) => {
  // Si le middleware verifyToken passe, le token est valide
  res.json({ 
    valid: true, 
    user: {
      userId: req.user.userId,
      email: req.user.email,
      role: req.user.role
    }
  });
});

/**
 * GET /api/auth/users
 * Récupérer tous les utilisateurs (admin uniquement)
 * Header: Authorization: Bearer <token>
 */
router.get('/users', authController.verifyToken, authController.verifyAdmin, authController.getAllUsers);

module.exports = router;
