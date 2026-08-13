// Local-dev / traditional-server entry point. Run this with "npm run dev" or
// "npm start" when hosting on a platform that runs a normal long-lived Node
// process (your own machine, a VPS, Render, Railway, etc).
// Deploying to Vercel instead? That uses api/index.js, not this file.
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import app from "./app.js";

dotenv.config();
connectDB();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Maroof Sweets API running on port ${PORT}`));
