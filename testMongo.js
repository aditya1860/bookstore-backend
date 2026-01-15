const mongoose = require("mongoose");

mongoose
  .connect("PASTE_FULL_MONGO_URI_HERE")
  .then(() => {
    console.log("MongoDB connected SUCCESSFULLY");
    process.exit(0);
  })
  .catch((err) => {
    console.error("MongoDB connection FAILED");
    console.error(err.message);
    process.exit(1);
  });
