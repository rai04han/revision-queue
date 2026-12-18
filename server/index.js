require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const { attachDevUser } = require("./middleware/identity");

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const HOST = process.env.HOST || "127.0.0.1";
const MONGODB_URI = process.env.MONGODB_URI;
const DEV_USER_ID = process.env.DEV_USER_ID?.trim();

app.use(express.json());

app.get("/api/health", (req,res) => {
    res.json({ status: "ok",
        db: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
    });
});

app.use("/api", attachDevUser);

app.get("/api/me",(req,res) => {
    res.json({ user: req.user });
});

async function startServer() {
    if (!MONGODB_URI) {
        console.error("missing MONGODB_URI in server/.env");
        process.exit(1);
    }
    if (!DEV_USER_ID) {
        console.error("missing DEV_USER_ID in server/.env");
        process.exit(1);
    }


    try {
        await mongoose.connect(MONGODB_URI);
        console.log(`Connected to MongoDB (db: ${mongoose.connection.name})`);

        app.listen(PORT, HOST, () => {
            console.log(`Server is running on http://${HOST}:${PORT}`);
        });
    } catch (err) {
      console.error("Failed to connect to MongoDB:", err.message);
      process.exit(1);
    }
}

startServer();


