import "dotenv/config";
import app from "./app.js";
import connectToDb from "./db/db.js";

const PORT = process.env.PORT || 5000;

// Connect DB
connectToDb();

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
