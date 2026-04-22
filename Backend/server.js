require("./src/config/env")
const app = require("./app");
const connectDB = require("./src/config/db");

const PORT = process.env.PORT || 8000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});