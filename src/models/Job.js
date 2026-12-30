
import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    department: String,
    location: String,
    type: String,
    employmentType: String,
    vacancies: Number,
    salary: String,
    experience: String,
    education: String,
    description: String,
    requirements: mongoose.Schema.Types.Mixed,
    responsibilities: mongoose.Schema.Types.Mixed,
    deadline: Date,
    isActive: { type: Boolean, default: true },
  },
  {
    timestamps: true,
    strict: false,
    collection: "careers",
  }
);

export default mongoose.models.Job ||
  mongoose.model("Job", schema);
