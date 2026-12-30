import "dotenv/config";
import mongoose from "mongoose";

try {
  await mongoose.connect(process.env.MONGODB_URI);

  const result = await mongoose.connection.db.collection("vaccines").updateOne(
    { name: "HPV Vaccine" },
    { $set: { image: "https://i.ibb.co/JR5YHxsh/pexels-maksgelatin-5994568.jpg" } }
  );

  console.log(result.matchedCount ? "putting the img" : "HPV Vaccine is not found");
} catch (error) {
  console.error("Error:", error.message);
} finally {
  await mongoose.disconnect();
}