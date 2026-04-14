import dotenv from "dotenv";
import connectDB from "./database/database.connection.js";
import app from "./app/server.js";

// Load environment variables
dotenv.config(
    { path: ".env" }
);

const PORT = process.env.PORT || 5000;

// Connect to MongoDB


connectDB().then(() => {
    app.listen(process.env.PORT, () => {
        console.log(`Server running on port ${process.env.PORT}`);
    });
}).catch((err) => {
    console.error('Failed to connect to MongoDB', err);
    process.exit(1);
});