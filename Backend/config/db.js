import mongoose from "mongoose";
import Otp from "../models/otp.js";

export const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is not defined in environment variables.");
    }

    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
      autoIndex: true,
    });

    let otpIndexes = [];
    try {
      otpIndexes = await Otp.collection.indexes();
    } catch (error) {
      if (error.code !== 26) {
        throw error;
      }
    }

    const obsoleteOtpIndex = otpIndexes.find(
      (index) =>
        index.unique &&
        index.key.email === 1 &&
        index.key.purpose === 1 &&
        !Object.prototype.hasOwnProperty.call(index.key, "role")
    );
    if (obsoleteOtpIndex) {
      await Otp.collection.dropIndex(obsoleteOtpIndex.name);
    }
    await Otp.createIndexes();

    console.log("Mongodb connected successfully......");
  } catch (error) {
    console.log(error)
  }
};