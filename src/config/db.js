import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.DB);
    console.log("MONGODB conectat");
  } catch (err) {
    console.log("ERROR", err.message);
    process.exit(1);
  }
};

export default connectDB;
