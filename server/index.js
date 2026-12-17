require("dotenv").config();
const express = require("express");
const app = express();
const PORT = Number(process.env.PORT) || 5000;
const HOST = process.env.HOST || "127.0.0.1";

app.use(express.json());

app.get("/api/health", (req,res) => {
    res.json({ status: "ok"});
});

app.listen(PORT, HOST, () => {
    console.log(`Server is running on http://${HOST}:${PORT}`);
});
