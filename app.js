const express = require("express");

const settingsRoutes = require("./routes/settingsRoutes");

const app = express();


// Middleware
app.use(express.json());


// Routes
app.use("/api/settings", settingsRoutes);


// Default route
app.get("/", (req, res) => {
    res.json({
        message: "User Settings API is running"
    });
});


// Server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});