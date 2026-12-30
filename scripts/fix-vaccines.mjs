import "dotenv/config";
import mongoose from "mongoose";

try {
  await mongoose.connect(process.env.MONGODB_URI);
  const vaccines = mongoose.connection.db.collection("vaccines");

  console.log("Database:", mongoose.connection.name);
  console.log("Mot vaccine:", await vaccines.countDocuments());

  const result = await vaccines.updateMany(
    { $or: [{ isActive: { $exists: false } }, { isActive: "true" }] },
    { $set: { isActive: true } }
  );

  console.log("Thik kora holo:", result.modifiedCount);
  console.log("Active vaccine:", await vaccines.countDocuments({ isActive: true }));
  console.log("Slug nei:", await vaccines.countDocuments({ slug: { $in: [null, ""] } }));
} catch (error) {
  console.error("Error:", error.message);
} finally {
  await mongoose.disconnect();
}
