import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

const connect_db = async () => {
  try {
    await mongoose.connect(process.env.URI);
    console.log("Connected to database");
  } catch (error) {
    console.log("Not connected to database");
    console.error(error);
  }
};

export default connect_db;