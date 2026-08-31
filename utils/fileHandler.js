const fs = require("fs/promises");
const path = require("path");

const filePath = path.join(__dirname, "../data/userSettings.json");

// Read settings from JSON file
const readSettings = async () => {
    try {
        const data = await fs.readFile(filePath, "utf-8");
        return JSON.parse(data);
    } catch (error) {
        console.error("Error reading settings file:", error);
        throw error;
    }
};

// Write settings to JSON file
const writeSettings = async (settings) => {
    try {
        await fs.writeFile(
            filePath,
            JSON.stringify(settings, null, 2),
            "utf-8"
        );
    } catch (error) {
        console.error("Error writing settings file:", error);
        throw error;
    }
};

module.exports = {
    readSettings,
    writeSettings
};