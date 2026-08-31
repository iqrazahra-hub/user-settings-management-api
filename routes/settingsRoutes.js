const express = require("express");

const {
    getAllSettings,
    getSettings,
    createSettings,
    updateSettings,
    deleteSettings
} = require("../controllers/settingsController");

const router = express.Router();


// GET ALL user settings
// GET /api/settings
router.get("/", getAllSettings);


// GET ONE user's settings
// GET /api/settings/:userId
router.get("/:userId", getSettings);


// CREATE user settings
// POST /api/settings
router.post("/", createSettings);


// UPDATE user settings
// PUT /api/settings/:userId
router.put("/:userId", updateSettings);


// DELETE user settings
// DELETE /api/settings/:userId
router.delete("/:userId", deleteSettings);


module.exports = router;