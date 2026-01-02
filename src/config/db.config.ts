import mongoose from "mongoose";
import { serverConfig } from "./index.config";

export async function connectDB() {
  try {
    await mongoose.connect(serverConfig.MONGO_URL);
    console.log(serverConfig.MONGO_URL);

    console.log("mongoose is connected");
  } catch (err) {
    console.log(err);
    throw err;
  }
}
