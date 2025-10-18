import mongoose from "mongoose";

export const connectDB = async (uri) => {
  await mongoose.connect(uri, {
    // mongoose v7+ uses unified topology by default; options left for clarity
  });
  console.log("MongoDB connected");
};
