import mongoose from "mongoose";
import { DB_NAME, MONGO_URI } from "../constants.js";

const connectDB = async () => {
  try {
    const connectionInstance = await mongoose.connect(
      `${MONGO_URI}/${DB_NAME}`
    );
    console.log(
      `✅ MongoDB connected !! DB HOST: ${connectionInstance.connection.host}`
    );
    return connectionInstance;
  } catch (error) {
    console.log("❌ MongoDB connection FAILED ", error);
    process.exit(1);
  }
};

export default connectDB;
