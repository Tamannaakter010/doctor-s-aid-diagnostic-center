// src/actions/job.js
"use server";

import { revalidatePath } from "next/cache";
import mongoose from "mongoose";
import dbConnect from "@/lib/mongodb"; // default export (same as doctor.js)
import { requireRole } from "@/lib/session";
import Job from "@/models/Job";
import JobApplication from "@/models/JobApplication";

const TYPES = ["full-time", "part-time", "contract", "internship"];
const STATUSES = ["pending", "shortlisted", "rejected", "hired"];

function clean(data) {
  const title = String(data?.title || "").trim();
  const department = String(data?.department || "").trim();
  if (!title) return { error: "Title is required" };
  if (!department) return { error: "Department is required" };

  let deadline = null;
  if (data.deadline) {
    const d = new Date(data.deadline);
    if (Number.isNaN(d.getTime())) return { error: "Invalid deadline" };
    deadline = d;
  }

  return {
    value: {
      title,
      department,
      type: TYPES.includes(data.type) ? data.type : "full-time",
      location: String(data.location || "").trim(),
      vacancies: Math.max(Number(data.vacancies) || 1, 1),
      salary: String(data.salary || "").trim(),
      description: String(data.description || "").trim(),
      requirements: String(data.requirements || "").trim(),
      deadline,
      isActive: data.isActive !== false,
    },
  };
}

function refresh(id) {
  revalidatePath("/career");
  revalidatePath("/admin/career");
  if (id) {
    revalidatePath(`/career/${id}`);
    revalidatePath(`/admin/career/${id}/applicants`);
  }
}

export async function createJob(data) {
  await requireRole("admin");
  const { value, error } = clean(data);
  if (error) return { error };
  await dbConnect();
  const job = await Job.create(value);
  refresh(job._id.toString());
  return { success: true, id: job._id.toString() };
}

export async function updateJob(id, data) {
  await requireRole("admin");
  const { value, error } = clean(data);
  if (error) return { error };
  await dbConnect();
  const job = await Job.findByIdAndUpdate(id, value, { new: true });
  if (!job) return { error: "Job not found" };
  refresh(id);
  return { success: true };
}

export async function toggleJobActive(id) {
  await requireRole("admin");
  await dbConnect();
  const job = await Job.findById(id);
  if (!job) return { error: "Job not found" };
  job.isActive = !job.isActive;
  await job.save();
  refresh(id);
  return { success: true, isActive: job.isActive };
}

export async function deleteJob(id) {
  await requireRole("admin");
  await dbConnect();
  await Promise.all([Job.findByIdAndDelete(id), JobApplication.deleteMany({ job: id })]);
  refresh(id);
  return { success: true };
}

// Public: anyone can apply
export async function applyToJob(jobId, data) {
  if (!mongoose.isValidObjectId(jobId)) return { error: "Invalid job" };

  const name = String(data?.name || "").trim();
  const email = String(data?.email || "").trim().toLowerCase();
  const phone = String(data?.phone || "").trim();
  if (!name || !email || !phone) return { error: "Name, email and phone are required" };
  if (!/^\S+@\S+\.\S+$/.test(email)) return { error: "Invalid email" };

  await dbConnect();
  const job = await Job.findById(jobId);
  if (!job || !job.isActive) return { error: "This job is no longer open" };
  if (job.deadline && job.deadline < new Date()) return { error: "Application deadline has passed" };

  try {
    await JobApplication.create({
      job: jobId,
      name,
      email,
      phone,
      coverLetter: String(data.coverLetter || "").trim(),
      resume: String(data.resume || "").trim(),
    });
  } catch (err) {
    if (err?.code === 11000) return { error: "You have already applied for this job" };
    throw err;
  }

  revalidatePath(`/admin/career/${jobId}/applicants`);
  revalidatePath("/admin/career");
  return { success: true };
}

export async function updateApplicationStatus(applicationId, status) {
  await requireRole("admin");
  if (!STATUSES.includes(status)) return { error: "Invalid status" };
  await dbConnect();
  const app = await JobApplication.findByIdAndUpdate(applicationId, { status }, { new: true });
  if (!app) return { error: "Application not found" };
  revalidatePath(`/admin/career/${app.job}/applicants`);
  return { success: true };
}