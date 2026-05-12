const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { registerResourceRoutes } = require("./routes/resources");
const authRouter = require("./routes/auth");
const clientsRouter = require("./routes/clients");

const app = express();
const allowedOrigins = new Set([
    "http://localhost:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:5174",
]);

app.use(cors({
    origin(origin, callback) {
        if (!origin || allowedOrigins.has(origin)) {
            return callback(null, true);
        }

        return callback(new Error(`Origin ${origin} is not allowed by CORS`));
    },
}));
app.use(express.json());

app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
});

app.use("/api/auth", authRouter);
app.use("/api/clients", clientsRouter);
registerResourceRoutes(app);

module.exports = app;
