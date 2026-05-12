const app = require("./app");

const PORT = Number(process.env.PORT || 8000);

app.listen(PORT, () => {
    console.log(`Serveur demarre sur http://localhost:${PORT}`);
});
