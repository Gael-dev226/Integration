// config.js — Centralisez votre configuration
module.exports = {
    JWT_SECRET: process.env.JWT_SECRET || "votre_secret_tres_long_et_aleatoire",
    PORT: process.env.PORT || 8000,
};
