const dotenv = require("dotenv");

// Load environment variables first
dotenv.config({ path: "./config.env" });

console.log("JWT_SECRET loaded:", !!process.env.JWT_SECRET);
console.log("JWT_EXPIRES_IN:", process.env.JWT_EXPIRES_IN);

const mongoose = require("mongoose");
const app = require("./app");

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