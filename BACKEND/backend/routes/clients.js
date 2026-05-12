const express = require("express");
const router  = express.Router();
const db      = require("../db");

router.get("/", (req, res) => {
    const sql = "SELECT * FROM Clients ORDER BY nom, prenoms,contact,email";

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
        }
        res.json(results);
    });
});

router.get("/:id", (req, res) => {
    const sql = "SELECT * FROM Clients WHERE id = ?";

    db.query(sql, [req.params.id], (err, results) => {
        if (err) {
            return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
        }
        if (results.length === 0) {
            return res.status(404).json({ message: "Client non trouvé" });
        }
        res.json(results[0]);
    });
});

router.post("/", (req, res) => {
    const {  nom, prenoms ,contact ,email} = req.body;

    // Validation côté serveur
    if (!nom || !prenoms || !contact || !email) {
        return res.status(400).json({ message: "Champs obligatoires manquants." });
    }

   

    const sql = `
        INSERT INTO Clients 
        (nom, prenoms, contact, email)
        VALUES (?, ?, ?, ?)
    `;

    const valeurs = [nom, prenoms, contact, email];

    db.query(sql, valeurs, (err, result) => {
        if (err) {
            return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
        }

        // Retourne le client créé avec son id généré par MySQL
        res.status(201).json({
            id: result.insertId,
            nom,
            prenoms,
            contact,
            email,
        });
    });
});

module.exports = router;