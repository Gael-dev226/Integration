const express = require("express");
const db = require("../db");

function crudRouter(config) {
    const router = express.Router();

    router.get("/", (req, res) => {
        db.query(buildSelect(config), (err, rows) => {
            if (err) return sendDbError(res, err);
            res.json(rows);
        });
    });

    router.post("/", (req, res) => {
        const values = pickValues(config, req.body);
        const missing = requiredFields(config).filter((field) => isEmpty(values[field]));

        if (missing.length > 0) {
            return res.status(400).json({ message: `Champs obligatoires manquants: ${missing.join(", ")}` });
        }

        const runInsert = () => {
            const columns = config.fields;
            const placeholders = columns.map(() => "?").join(", ");
            const sql = `INSERT INTO ${config.table} (${columns.join(", ")}) VALUES (${placeholders})`;

            db.query(sql, columns.map((field) => normalizeValue(values[field])), (err, result) => {
                if (err) return sendDbError(res, err);
                res.status(201).json({ id: result.insertId, ...values });
            });
        };

        if (config.singleActiveField && isTruthy(values[config.singleActiveField])) {
            return db.query(`UPDATE ${config.table} SET ${config.singleActiveField} = 0`, (err) => {
                if (err) return sendDbError(res, err);
                runInsert();
            });
        }

        runInsert();
    });

    router.put("/:id", (req, res) => {
        const values = pickValues(config, req.body);
        const missing = requiredFields(config).filter((field) => isEmpty(values[field]));

        if (missing.length > 0) {
            return res.status(400).json({ message: `Champs obligatoires manquants: ${missing.join(", ")}` });
        }

        const runUpdate = () => {
            const assignments = config.fields.map((field) => `${field} = ?`).join(", ");
            const sql = `UPDATE ${config.table} SET ${assignments} WHERE id = ?`;
            const params = [...config.fields.map((field) => normalizeValue(values[field])), req.params.id];

            db.query(sql, params, (err, result) => {
                if (err) return sendDbError(res, err);
                if (result.affectedRows === 0) return res.status(404).json({ message: "Enregistrement introuvable." });
                res.json({ id: Number(req.params.id), ...values });
            });
        };

        if (config.singleActiveField && isTruthy(values[config.singleActiveField])) {
            return db.query(
                `UPDATE ${config.table} SET ${config.singleActiveField} = 0 WHERE id <> ?`,
                [req.params.id],
                (err) => {
                    if (err) return sendDbError(res, err);
                    runUpdate();
                },
            );
        }

        runUpdate();
    });

    router.delete("/:id", (req, res) => {
        db.query(`DELETE FROM ${config.table} WHERE id = ?`, [req.params.id], (err, result) => {
            if (err) return sendDbError(res, err);
            if (result.affectedRows === 0) return res.status(404).json({ message: "Enregistrement introuvable." });
            res.json({ message: "Suppression effectuee avec succes." });
        });
    });

    return router;
}

function buildSelect(config) {
    const columns = [`${config.alias || config.table}.id`];
    for (const field of config.fields) {
        columns.push(`${config.alias || config.table}.${field}`);
    }

    const joins = [];
    for (const join of config.joins || []) {
        joins.push(`LEFT JOIN ${join.table} ${join.alias} ON ${join.alias}.id = ${config.alias || config.table}.${join.localKey}`);
        const labelExpression = join.labelColumn || `${join.alias}.libelle`;
        columns.push(`${labelExpression} AS ${join.output}`);
    }

    return `
        SELECT ${columns.join(", ")}
        FROM ${config.table} ${config.alias || ""}
        ${joins.join("\n")}
        ORDER BY ${config.orderBy || `${config.alias || config.table}.id DESC`}
    `;
}

function pickValues(config, body) {
    return config.fields.reduce((values, field) => {
        values[field] = body[field];
        return values;
    }, {});
}

function requiredFields(config) {
    const nullable = new Set(config.nullable || []);
    return config.fields.filter((field) => !nullable.has(field));
}

function normalizeValue(value) {
    if (value === "" || value === undefined) return null;
    if (value === true) return 1;
    if (value === false) return 0;
    return value;
}

function isEmpty(value) {
    return value === undefined || value === null || value === "";
}

function isTruthy(value) {
    return value === true || value === 1 || value === "1" || value === "true" || value === "on";
}

function sendDbError(res, err) {
    if (err.errno === 1451 || err.code === "ER_ROW_IS_REFERENCED_2") {
        return res.status(409).json({
            message: "Impossible de supprimer cet element, car il est deja utilise ailleurs dans l'application.",
            erreur: err.message,
        });
    }

    if (err.errno === 1452 || err.code === "ER_NO_REFERENCED_ROW_2") {
        return res.status(400).json({
            message: "Reference invalide: verifiez les champs lies avant d'enregistrer.",
            erreur: err.message,
        });
    }

    if (err.errno === 1062 || err.code === "ER_DUP_ENTRY") {
        return res.status(409).json({
            message: "Un enregistrement avec ces informations existe deja.",
            erreur: err.message,
        });
    }

    return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
}

module.exports = crudRouter;
