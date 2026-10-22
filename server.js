
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const app = require("./app");

// Load environment variables from config.env
dotenv.config({ path: "./config.env" });

const port = 4001;

// Connect to MongoDB Atlas
mongoose.connect(process.env.DATABASE_CLOUD)
    .then(() => {
        console.log("Database connected successfully");

        app.listen(port, () => {
            console.log(`App running on port ${port}..`);
        });
    })
    .catch((error) => {
        console.log("Database connection failed:", error.message);
    });
