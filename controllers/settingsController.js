const {
    readSettings,
    writeSettings
} = require("../utils/fileHandler");


// ==========================================
// GET ALL USER SETTINGS
// GET /api/settings
// ==========================================

const getAllSettings = async (req, res) => {
    try {
        const settings = await readSettings();

        return res.status(200).json(settings);

    } catch (error) {
        console.error("GET ALL error:", error);

        return res.status(500).json({
            message: "Failed to retrieve user settings"
        });
    }
};

const getSettings = async (req, res) => {
    try {
        const { userId } = req.params;

        // Validate userId
        if (!userId || typeof userId !== "string") {
            return res.status(400).json({
                message: "userId is required"
            });
        }

        const settings = await readSettings();

        const userSettings = settings.find(
            user => user.userId === userId
        );

        // User not found
        if (!userSettings) {
            return res.status(404).json({
                message: "User settings not found"
            });
        }

        return res.status(200).json(userSettings);

    } catch (error) {
        console.error("GET error:", error);

        return res.status(500).json({
            message: "Failed to retrieve user settings"
        });
    }
};


// ==========================================
// CREATE USER SETTINGS
// POST /api/settings
// ==========================================

const createSettings = async (req, res) => {
    try {

        const {
            userId,
            language,
            notificationsEnabled,
            timezone
        } = req.body;


        // -------------------------------
        // VALIDATION
        // -------------------------------

        if (!userId || typeof userId !== "string") {
            return res.status(400).json({
                message: "userId is required and must be a string"
            });
        }


        if (!["EN", "UR"].includes(language)) {
            return res.status(400).json({
                message: "language must be either EN or UR"
            });
        }


        if (typeof notificationsEnabled !== "boolean") {
            return res.status(400).json({
                message: "notificationsEnabled must be a boolean"
            });
        }


        if (!timezone || typeof timezone !== "string") {
            return res.status(400).json({
                message: "timezone is required and must be a string"
            });
        }


        // -------------------------------
        // READ EXISTING SETTINGS
        // -------------------------------

        const settings = await readSettings();


        // -------------------------------
        // CHECK DUPLICATE USER ID
        // -------------------------------

        const existingUser = settings.find(
            user => user.userId === userId
        );

        if (existingUser) {
            return res.status(409).json({
                message: "userId already exists"
            });
        }

        const now = new Date().toISOString();

        const newSettings = {
            userId,
            language,
            notificationsEnabled,
            timezone,
            createdAt: now,
            updatedAt: now
        };

        settings.push(newSettings);

        await writeSettings(settings);

        console.log(`Settings created for user: ${userId}`);


        return res.status(201).json({
            message: "User settings created successfully",
            data: newSettings
        });

    } catch (error) {

        console.error("POST error:", error);

        return res.status(500).json({
            message: "Failed to create user settings",
            error: error.message
        });
    }
};

const updateSettings = async (req, res) => {
    try {

        const { userId } = req.params;

        const {
            language,
            notificationsEnabled,
            timezone
        } = req.body;
        if (!userId || typeof userId !== "string") {
            return res.status(400).json({
                message: "userId is required"
            });
        }


        if (!["EN", "UR"].includes(language)) {
            return res.status(400).json({
                message: "language must be either EN or UR"
            });
        }


        if (typeof notificationsEnabled !== "boolean") {
            return res.status(400).json({
                message: "notificationsEnabled must be a boolean"
            });
        }


        if (!timezone || typeof timezone !== "string") {
            return res.status(400).json({
                message: "timezone is required and must be a string"
            });
        }
        const settings = await readSettings();


        const index = settings.findIndex(
            user => user.userId === userId
        );

        if (index === -1) {
            return res.status(404).json({
                message: "User settings not found"
            });
        }
        const updatedUser = {
            ...settings[index],

            language,
            notificationsEnabled,
            timezone,

            updatedAt: new Date().toISOString()
        };


        settings[index] = updatedUser;

        await writeSettings(settings);

        console.log(`Settings updated for user: ${userId}`);


        return res.status(200).json({
            message: "User settings updated successfully",
            data: updatedUser
        });

    } catch (error) {

        console.error("PUT error:", error);

        return res.status(500).json({
            message: "Failed to update user settings",
            error: error.message
        });
    }
};
const deleteSettings = async (req, res) => {
    try {

        const { userId } = req.params;

        if (!userId || typeof userId !== "string") {
            return res.status(400).json({
                message: "userId is required"
            });
        }

        const settings = await readSettings();

        const index = settings.findIndex(
            user => user.userId === userId
        );

        if (index === -1) {
            return res.status(404).json({
                message: "User settings not found"
            });
        }

        settings.splice(index, 1);

        await writeSettings(settings);


        console.log(`Settings deleted for user: ${userId}`);


        return res.status(200).json({
            message: "User settings deleted successfully"
        });

    } catch (error) {

        console.error("DELETE error:", error);

        return res.status(500).json({
            message: "Failed to delete user settings",
            error: error.message
        });
    }
};

module.exports = {
    getAllSettings,
    getSettings,
    createSettings,
    updateSettings,
    deleteSettings
};