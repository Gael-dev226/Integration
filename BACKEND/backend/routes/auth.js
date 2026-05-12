// routes/auth.js  — ajoutez ce bloc après la route /login
const express = require("express");
const router  = express.Router();
const db      = require("../db");
const verifyToken = require('../middleware/verifyToken');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config');

// GET /api/auth/me
router.get('/me', verifyToken, (req, res) => {
  db.query(
    'SELECT id, nom, email FROM utilisateurs WHERE id = ?',
    [req.utilisateur.id],
    (err, results) => {
      if (err || results.length === 0)
        return res.status(404).json({ message: 'Utilisateur introuvable.' });
      res.json(results[0]);
    }
  );
});

// ==================== ROUTE LOGIN ====================
router.post("/login", (req, res) => {
    const { email, password } = req.body;

    // 1. Validation des champs
    if (!email || !password) {
        return res.status(400).json({ message: "Email et mot de passe requis." });
    }

    // 2. Requête SQL
    const sql = "SELECT * FROM utilisateurs WHERE email = ?";
    
    db.query(sql, [email], async (err, results) => {
        if (err) {
            console.error("Erreur DB:", err);
            return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
        }

        // 3. Vérification existence utilisateur
        if (results.length === 0) {
            return res.status(401).json({ message: "Email ou mot de passe incorrect." });
        }

        const user = results[0];

        const validPassword = await bcrypt.compare(password, user.password);
        
        if (!validPassword) {
            return res.status(401).json({ message: "Email ou mot de passe incorrect." });
        }

        // 5. Génération du token JWT
        const token = jwt.sign(
            { id: user.id, email: user.email },
            JWT_SECRET,
            { expiresIn: "24h" }
        );

        // 6. Réponse conforme au frontend
        res.json({
            message: "Connexion réussie",
            token: token,
            utilisateur: {
                id: user.id,
                nom: user.nom,
                email: user.email
            }
        });
    });
});


module.exports = router;