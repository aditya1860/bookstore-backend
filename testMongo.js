import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected SUCCESSFULLY");
    process.exit(0);
  })
  .catch((err) => {
    console.error("MongoDB connection FAILED");
    console.error(err.message);
    process.exit(1);
  });
