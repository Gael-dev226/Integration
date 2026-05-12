const text = (name, label, extra = {}) => ({ name, label, ...extra });
const select = (name, label, endpoint, extra = {}) => ({ name, label, endpoint, type: 'select', ...extra });

export const crudConfigs = {
    ecoles: {
        title: 'Gestion des ecoles',
        endpoint: '/api/ecoles',
        fields: [
            text('libelle', 'Libelle'),
            text('adresse', 'Adresse', { optional: true, multiline: true }),
            text('telephone', 'Telephone', { optional: true }),
            text('email', 'Email', { type: 'email', optional: true }),
        ],
        columns: [
            text('id', 'N'),
            text('libelle', 'Libelle'),
            text('adresse', 'Adresse'),
            text('telephone', 'Telephone'),
            text('email', 'Email'),
        ],
    },
    filieres: {
        title: 'Gestion des filieres',
        endpoint: '/api/filieres',
        fields: [
            text('code', 'Code', { optional: true }),
            text('libelle', 'Libelle'),
            text('description', 'Description', { optional: true, multiline: true }),
        ],
        columns: [text('code', 'Code'), text('libelle', 'Libelle'), text('description', 'Description')],
    },
    specialites: {
        title: 'Gestion des specialites',
        endpoint: '/api/specialites',
        fields: [
            text('libelle', 'Libelle'),
            select('filieres_id', 'Filiere', '/api/filieres'),
            text('description', 'Description', { optional: true, multiline: true }),
        ],
        columns: [text('libelle', 'Libelle'), text('filiere_libelle', 'Filiere'), text('description', 'Description')],
    },
    cycles: {
        title: 'Gestion des cycles',
        endpoint: '/api/cycles',
        fields: [
            text('libelle', 'Libelle'),
            text('duree_annees', 'Duree en annees', { type: 'number', inputProps: { min: 1 } }),
        ],
        columns: [text('libelle', 'Libelle'), text('duree_annees', 'Duree')],
    },
    niveaux: {
        title: 'Gestion des niveaux',
        endpoint: '/api/niveaux',
        fields: [
            text('libelle', 'Libelle'),
            text('ordre', 'Ordre', { type: 'number', inputProps: { min: 1 } }),
        ],
        columns: [text('libelle', 'Libelle'), text('ordre', 'Ordre')],
    },
    parcours: {
        title: 'Gestion des parcours',
        endpoint: '/api/parcours',
        fields: [
            text('libelle', 'Libelle'),
            select('specialites_id', 'Specialite', '/api/specialites'),
            select('niveaux_id', 'Niveau', '/api/niveaux'),
            select('cycles_id', 'Cycle', '/api/cycles', { optional: true }),
        ],
        columns: [
            text('libelle', 'Libelle'),
            text('specialite_libelle', 'Specialite'),
            text('niveau_libelle', 'Niveau'),
            text('cycle_libelle', 'Cycle'),
        ],
    },
    anneeacademiques: {
        title: 'Gestion des annees academiques',
        endpoint: '/api/anneeacademiques',
        fields: [
            text('libelle', 'Libelle'),
            text('date_debut', 'Date de debut', { type: 'date' }),
            text('date_fin', 'Date de fin', { type: 'date' }),
            text('est_active', 'Annee active', { type: 'checkbox' }),
        ],
        columns: [
            text('libelle', 'Libelle'),
            text('date_debut', 'Debut', { type: 'date' }),
            text('date_fin', 'Fin', { type: 'date' }),
            text('est_active', 'Active', { type: 'boolean' }),
        ],
    },
    etudiants: {
        title: 'Gestion des etudiants',
        endpoint: '/api/etudiants',
        fields: [
            text('nom', 'Nom'),
            text('prenoms', 'Prenoms'),
            select('pays_id', 'Pays', '/api/pays'),
            select('civilites_id', 'Civilite', '/api/civilites'),
            text('dateNaissance', 'Date de naissance', { type: 'date', optional: true }),
            text('email', 'Email', { type: 'email', optional: true }),
            text('telephone', 'Telephone', { optional: true }),
        ],
        columns: [
            text('nom', 'Nom'),
            text('prenoms', 'Prenoms'),
            text('pays_libelle', 'Pays'),
            text('civilite_libelle', 'Civilite'),
            text('dateNaissance', 'Naissance', { type: 'date' }),
            text('email', 'Email'),
            text('telephone', 'Telephone'),
        ],
    },
    inscriptions: {
        title: 'Gestion des inscriptions',
        endpoint: '/api/inscriptions',
        fields: [
            select('etudiants_id', 'Etudiant', '/api/etudiants', {
                optionLabel: (row) => `${row.nom} ${row.prenoms}`,
            }),
            select('parcours_id', 'Parcours', '/api/parcours'),
            select('annee_academique_id', 'Annee academique', '/api/anneeacademiques'),
            select('decisions_id', 'Decision', '/api/decisions'),
            text('dateInscription', 'Date inscription', { type: 'date' }),
        ],
        columns: [
            text('etudiant_libelle', 'Etudiant'),
            text('parcours_libelle', 'Parcours'),
            text('annee_academique_libelle', 'Annee'),
            text('decision_libelle', 'Decision'),
            text('dateInscription', 'Date', { type: 'date' }),
        ],
    },
    decisions: {
        title: 'Gestion des decisions',
        endpoint: '/api/decisions',
        fields: [
            text('libelle', 'Libelle'),
            text('description', 'Description', { optional: true, multiline: true }),
        ],
        columns: [text('libelle', 'Libelle'), text('description', 'Description')],
    },
    pays: {
        title: 'Gestion des pays',
        endpoint: '/api/pays',
        fields: [
            text('libelle', 'Libelle'),
            text('nationalite', 'Nationalite', { optional: true }),
            text('code', 'Code', { optional: true }),
            text('iso', 'ISO', { optional: true }),
        ],
        columns: [
            text('libelle', 'Pays'),
            text('nationalite', 'Nationalite'),
            text('code', 'Code'),
            text('iso', 'ISO'),
        ],
    },
    civilites: {
        title: 'Gestion des civilites',
        endpoint: '/api/civilites',
        fields: [
            text('libelle', 'Libelle'),
            text('abreviation', 'Abreviation', { optional: true }),
        ],
        columns: [text('libelle', 'Libelle'), text('abreviation', 'Abreviation')],
    },
};
