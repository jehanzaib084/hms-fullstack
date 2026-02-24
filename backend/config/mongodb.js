import mongoose from "mongoose";

const connectDB = async () => {
  mongoose.connection.on("connected", () => console.log("Database Connected"));

  let uri = process.env.MONGODB_URI || "";
  if (!uri) {
    throw new Error("MONGODB_URI environment variable is not set");
  }

  // If user provided a host:port (without scheme), prepend mongodb://
  if (!uri.startsWith("mongodb://") && !uri.startsWith("mongodb+srv://")) {
    uri = `mongodb://${uri}`;
  }

  // Ensure no trailing slashes, then append DB name
  uri = uri.replace(/\/+$/g, "");
  const dbName = "cureflow";
  await mongoose.connect(`${uri}/${dbName}`);
};

export default connectDB;
