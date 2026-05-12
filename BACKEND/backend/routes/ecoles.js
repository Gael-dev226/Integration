const express = require("express");
const router  = express.Router();
const db      = require("../db");

router.get("/", (req, res) => {
    const sql = "SELECT * FROM ecoles ORDER BY id";

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
        }
        res.json(results);
    });
});

router.get("/:id", (req, res) => {
    const sql = "SELECT * FROM ecoles WHERE id = ?";

    db.query(sql, [req.params.id], (err, results) => {
        if (err) {
            return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
        }
        if (results.length === 0) {
            return res.status(404).json({ message: "École non trouvée" });
        }
        res.json(results[0]);
    });
});

router.post("/", (req, res) => {
    const { libelle, adresse, telephone, email } = req.body;

    // Validation côté serveur
    if (!libelle) {
        return res.status(400).json({ message: "Le libellé de l'école est obligatoire." });
    }

    const sql = `
        INSERT INTO ecoles
        (libelle, adresse, telephone, email)
        VALUES (?, ?, ?, ?)
    `;

    const valeurs = [libelle, adresse || null, telephone || null, email || null];

    db.query(sql, valeurs, (err, result) => {
        if (err) {
            return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
        }

        // Retourne l'école créée avec son id généré par MySQL
        res.status(201).json({
            id: result.insertId,
            libelle,
            adresse,
            telephone,
            email,
        });
    });
});
router.put("/:id", (req, res) => {
    const { libelle, adresse, telephone, email } = req.body;

    // Validation côté serveur
    if (!libelle) {
        return res.status(400).json({ message: "Le libellé de l'école est obligatoire." });
    }

    const sql = `
        UPDATE ecoles
        SET libelle = ?, adresse = ?, telephone = ?, email = ?
        WHERE id = ?
    `;

    const valeurs = [libelle, adresse || null, telephone || null, email || null, req.params.id];

    db.query(sql, valeurs, (err, result) => {
        if (err) {
            return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "École non trouvée" });
        }
        res.json({
            id: parseInt(req.params.id),
            libelle,
            adresse,
            telephone,
            email,
        });
    });
});

router.delete("/:id", (req, res) => {
    const sql = "DELETE FROM ecoles WHERE id = ?";

    db.query(sql, [req.params.id], (err, result) => {
        if (err) {
            return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "École non trouvée" });
        }
        res.json({ message: "École supprimée avec succès" });
    });
});

module.exports = router;   