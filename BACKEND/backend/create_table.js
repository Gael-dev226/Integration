const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '2005',
  database: 'gestion_2ie'
});

db.connect((err) => {
  if (err) {
    console.error('Erreur de connexion:', err);
    return;
  }
  console.log('Connecté à MySQL');

  const sql = `CREATE TABLE IF NOT EXISTS \`ecoles\` (
    \`id\` int NOT NULL AUTO_INCREMENT PRIMARY KEY,
    \`libelle\` varchar(45) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    \`adresse\` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
    \`telephone\` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    \`email\` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`;

  db.query(sql, (err, result) => {
    if (err) {
      console.error('Erreur création table:', err);
    } else {
      console.log('Table écoles créée avec succès');
    }
    db.end();
  });
});