const mongoose = require("mongoose");

const dbConnect = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_LOCAL_URI);
  } catch (err) {
    console.error(err);
  }
};

module.exports = dbConnect;
