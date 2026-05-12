const crudRouter = require("./crudRouter");

const resources = {
    ecoles: {
        table: "ecoles",
        fields: ["libelle", "adresse", "telephone", "email"],
        nullable: ["adresse", "telephone", "email"],
        orderBy: "ecoles.libelle",
    },
    filieres: {
        table: "filieres",
        fields: ["code", "libelle", "description"],
        nullable: ["code", "description"],
        orderBy: "filieres.libelle",
    },
    specialites: {
        table: "specialites",
        alias: "s",
        fields: ["libelle", "filieres_id", "description"],
        nullable: ["description"],
        joins: [{ table: "filieres", alias: "f", localKey: "filieres_id", output: "filiere_libelle" }],
        orderBy: "s.libelle",
    },
    cycles: {
        table: "cycles",
        fields: ["libelle", "duree_annees"],
        orderBy: "cycles.libelle",
    },
    niveaux: {
        table: "niveaux",
        fields: ["libelle", "ordre"],
        orderBy: "niveaux.ordre",
    },
    parcours: {
        table: "parcours",
        alias: "p",
        fields: ["libelle", "specialites_id", "niveaux_id", "cycles_id"],
        nullable: ["cycles_id"],
        joins: [
            { table: "specialites", alias: "s", localKey: "specialites_id", output: "specialite_libelle" },
            { table: "niveaux", alias: "n", localKey: "niveaux_id", output: "niveau_libelle" },
            { table: "cycles", alias: "c", localKey: "cycles_id", output: "cycle_libelle" },
        ],
        orderBy: "p.libelle",
    },
    anneeacademiques: {
        table: "anneeacademiques",
        fields: ["libelle", "date_debut", "date_fin", "est_active"],
        singleActiveField: "est_active",
        orderBy: "anneeacademiques.date_debut DESC",
    },
    etudiants: {
        table: "etudiants",
        alias: "e",
        fields: ["nom", "prenoms", "pays_id", "civilites_id", "dateNaissance", "email", "telephone"],
        nullable: ["dateNaissance", "email", "telephone"],
        joins: [
            { table: "pays", alias: "p", localKey: "pays_id", output: "pays_libelle" },
            { table: "civilites", alias: "c", localKey: "civilites_id", output: "civilite_libelle" },
        ],
        orderBy: "e.nom, e.prenoms",
    },
    inscriptions: {
        table: "inscriptions",
        alias: "i",
        fields: ["etudiants_id", "parcours_id", "annee_academique_id", "decisions_id", "dateInscription"],
        joins: [
            { table: "etudiants", alias: "e", localKey: "etudiants_id", labelColumn: "CONCAT(e.nom, ' ', e.prenoms)", output: "etudiant_libelle" },
            { table: "parcours", alias: "p", localKey: "parcours_id", output: "parcours_libelle" },
            { table: "anneeacademiques", alias: "a", localKey: "annee_academique_id", output: "annee_academique_libelle" },
            { table: "decisions", alias: "d", localKey: "decisions_id", output: "decision_libelle" },
        ],
        orderBy: "i.dateInscription DESC",
    },
    decisions: {
        table: "decisions",
        fields: ["libelle", "description"],
        nullable: ["description"],
        orderBy: "decisions.libelle",
    },
    pays: {
        table: "pays",
        fields: ["libelle", "nationalite", "code", "iso"],
        nullable: ["nationalite", "code", "iso"],
        orderBy: "pays.libelle",
    },
    civilites: {
        table: "civilites",
        fields: ["libelle", "abreviation"],
        nullable: ["abreviation"],
        orderBy: "civilites.libelle",
    },
};

function registerResourceRoutes(app) {
    for (const [path, config] of Object.entries(resources)) {
        app.use(`/api/${path}`, crudRouter(config));
    }
}

module.exports = { registerResourceRoutes, resources };
