// Controller pour l'authentification des utilisateurs
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Secret pour signer les tokens JWT (à mettre dans .env en production)
const JWT_SECRET = process.env.JWT_SECRET || 'votre_secret_jwt_a_changer';
const JWT_EXPIRES_IN = '24h'; // Durée de validité du token

/**
 * Inscription d'un nouvel utilisateur
 * POST /api/auth/register
 */
exports.register = async (req, res) => {
  const { email, password, name } = req.body;
  const db = req.app.locals.db;

  try {
    // Validation des données
    if (!email || !password || !name) {
      return res.status(400).json({ error: 'Email, mot de passe et nom requis' });
    }

    // Vérifier si l'utilisateur existe déjà
    const userExists = await db.query(
      'SELECT id FROM users WHERE email = $1',
      [email]
    );

    if (userExists.rows.length > 0) {
      return res.status(409).json({ error: 'Un utilisateur avec cet email existe déjà' });
    }

    // Hash du mot de passe avec bcrypt (10 rounds de salage)
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insertion du nouvel utilisateur dans la base de données
    const result = await db.query(
      'INSERT INTO users (email, password, name, role) VALUES ($1, $2, $3, $4) RETURNING id, email, name, role',
      [email, hashedPassword, name, 'user'] // Par défaut, le rôle est 'user'
    );

    const newUser = result.rows[0];

    // Génération du token JWT
    const token = jwt.sign(
      { userId: newUser.id, email: newUser.email, role: newUser.role },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    console.log(`✅ Nouvel utilisateur enregistré: ${newUser.email}`);

    res.status(201).json({
      message: 'Utilisateur créé avec succès',
      user: {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
        role: newUser.role
      },
      token
    });

  } catch (error) {
    console.error('❌ Erreur lors de l\'inscription:', error);
    res.status(500).json({ error: 'Erreur lors de l\'inscription' });
  }
};

/**
 * Connexion d'un utilisateur existant
 * POST /api/auth/login
 */
exports.login = async (req, res) => {
  const { email, password } = req.body;
  const db = req.app.locals.db;

  try {
    // Validation des données
    if (!email || !password) {
      return res.status(400).json({ error: 'Email et mot de passe requis' });
    }

    // Rechercher l'utilisateur par email
    const result = await db.query(
      'SELECT id, email, password, name, role FROM users WHERE email = $1',
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Email ou mot de passe incorrect' });
    }

    const user = result.rows[0];

    // Vérifier le mot de passe avec bcrypt
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Email ou mot de passe incorrect' });
    }

    // Génération du token JWT
    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    console.log(`✅ Connexion réussie: ${user.email} (${user.role})`);

    res.json({
      message: 'Connexion réussie',
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role
      },
      token
    });

  } catch (error) {
    console.error('❌ Erreur lors de la connexion:', error);
    res.status(500).json({ error: 'Erreur lors de la connexion' });
  }
};

/**
 * Middleware pour vérifier le token JWT
 * À utiliser pour protéger les routes nécessitant une authentification
 */
exports.verifyToken = (req, res, next) => {
  // Récupérer le token depuis le header Authorization
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ error: 'Token d\'authentification manquant' });
  }

  // Format attendu: "Bearer TOKEN"
  const token = authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Format du token invalide' });
  }

  try {
    // Vérifier et décoder le token
    const decoded = jwt.verify(token, JWT_SECRET);
    
    // Ajouter les informations de l'utilisateur à la requête
    req.user = decoded;
    next();

  } catch (error) {
    console.error('❌ Token invalide:', error.message);
    return res.status(401).json({ error: 'Token invalide ou expiré' });
  }
};

/**
 * Middleware pour vérifier que l'utilisateur est un admin
 * À utiliser après verifyToken
 */
exports.verifyAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Accès réservé aux administrateurs' });
  }
  next();
};

/**
 * Récupérer tous les utilisateurs (admin uniquement)
 * GET /api/auth/users
 */
exports.getAllUsers = async (req, res) => {
  const db = req.app.locals.db;

  try {
    // Récupérer tous les utilisateurs avec leurs statistiques de commandes
    const result = await db.query(`
      SELECT 
        u.id, 
        u.email, 
        u.name, 
        u.role, 
        u.created_at,
        COUNT(o.id) as total_orders,
        COALESCE(SUM(o.total_amount), 0) as total_spent
      FROM users u
      LEFT JOIN orders o ON u.id = o.user_id
      GROUP BY u.id, u.email, u.name, u.role, u.created_at
      ORDER BY u.created_at DESC
    `);

    console.log(`✅ ${result.rows.length} utilisateurs récupérés`);

    res.json({ users: result.rows });

  } catch (error) {
    console.error('❌ Erreur lors de la récupération des utilisateurs:', error);
    res.status(500).json({ error: 'Erreur lors de la récupération des utilisateurs' });
  }
};
