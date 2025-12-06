import dotenv from "dotenv";
dotenv.config();

import { app } from "./app";
import { connectMongoDB } from "./database/mongo";

// Load ALL queues + ALL workers at startup
import "./queue";  

const PORT = process.env.PORT || 5000;

async function startServer() {
  await connectMongoDB();

  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
}

startServer();
