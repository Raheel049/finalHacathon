// import mongoose from "mongoose";

// export const dbConnect = () => {

//     const URI = process.env.MONGODB_URI
//     mongoose.connect(URI)

//     .then(() => console.log("Database connected successfully"))

//     .catch((error) => {
//         console.log("error", error)
//     })
// }

import mongoose from "mongoose";

let isConnected = false;

export const dbConnect = async () => {
  if (isConnected) return;

  try {
    const db = await mongoose.connect(process.env.MONGODB_URI);
    isConnected = db.connections[0].readyState === 1;
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    throw error;
  }
};
