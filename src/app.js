const express = require('express');
const app = express();
const noteRoutes = require('./routes/noteRoutes');

app.use(express.json());
app.use("/api/notes", noteRoutes);
app.get("/", (req, res) => {
    res.send("Welcome to the Smart Notes API");
});





module.exports = app;