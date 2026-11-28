const app = require("../app/utils/app");
const connectDB = require("../app/config/db");

const handler = async (req, res) => {
  try {
    await connectDB();
    return app(req, res);
  } catch (error) {
    console.console.log("Database Connection error:", error);;
    
    return res.status(500).json({
      success: false,
      message: "Database Connecetion Failed",
    });
  }
};

module.exports = handler;
