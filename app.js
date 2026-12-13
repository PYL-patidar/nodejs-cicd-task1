const express = require("express");

const app = express();

const PORT = 3000;

// Home Route
app.get("/", (req, res) => {
    res.send("Welcome to My Node.js Application!");
});

// Health Check API
app.get("/health", (req, res) => {
    res.json({
        status: "Healthy",
        message: "Application is running successfully"
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});