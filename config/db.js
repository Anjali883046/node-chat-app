const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Fail early if the environment variable is missing
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is not defined in your environment variables (.env file).');
    }

    // Connect with standard configuration setups
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(MongoDB Connected successfully: ${conn.connection.host});
  } catch (error) {
    console.error(Database connection error: ${error.message});
    // Exit process with failure code
    process.exit(1);
  }
};

module.exports = connectDB;