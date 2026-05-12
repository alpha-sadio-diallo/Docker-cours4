const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Servir le fichier index.html
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// Addition
app.get("/add", (req, res) => {
    const a = parseFloat(req.query.a);
    const b = parseFloat(req.query.b);

    res.json({
        operation: "addition",
        result: a + b
    });
});

// Soustraction
app.get("/subtract", (req, res) => {
    const a = parseFloat(req.query.a);
    const b = parseFloat(req.query.b);

    res.json({
        operation: "soustraction",
        result: a - b
    });
});

// Multiplication
app.get("/multiply", (req, res) => {
    const a = parseFloat(req.query.a);
    const b = parseFloat(req.query.b);

    res.json({
        operation: "multiplication",
        result: a * b
    });
});

// Division
app.get("/divide", (req, res) => {
    const a = parseFloat(req.query.a);
    const b = parseFloat(req.query.b);

    if (b === 0) {
        return res.status(400).json({
            error: "Division par zéro impossible"
        });
    }

    res.json({
        operation: "division",
        result: a / b
    });
});

app.listen(PORT, () => {
    console.log(`API Calculatrice démarrée sur le port ${PORT}`);
});