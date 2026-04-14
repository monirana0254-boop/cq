import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

export const connectDB = async () => {
  try {
    await mongoose.connect("mongodb+srv://cq:jpq7cai3WiwRlENY@pre-prod.4uvb1if.mongodb.net/?appName=pre-prod");
    console.log('MongoDB connected successfully');
  } catch (err) {
    console.error('MongoDB connection error:', err);
    process.exit(1); // Exit process with failure
  }
};