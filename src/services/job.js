
import mongoose from "mongoose";
import dbConnect from "@/lib/mongodb";
import Job from "@/models/Job";
import JobApplication from "@/models/JobApplication";
import { escapeRegex, toInt } from "@/lib/queryUtils";

export const JOBS_PAGE_SIZE = 10;

const SORTS = {
  newest: { createdAt: -1 },
  deadline: { deadline: 1, createdAt: -1 },
  title: { title: 1 },
};

const serialize = (value) => JSON.parse(JSON.stringify(value));

const normalizeJob = (job) => ({
  ...job,
  type: job.type || job.employmentType || "",
});

export async function getJobsPage(
  searchParams = {},
  { includeInactive = false } = {}
) {
  await dbConnect();

  const q = String(searchParams.q || "").trim();
  const type = String(searchParams.type || "").trim();
  const department = String(searchParams.department || "").trim();
  const sort = String(searchParams.sort || "newest");
  const page = Math.max(1, toInt(searchParams.page, 1));

  const filter = {};

  if (!includeInactive) {
    filter.isActive = { $ne: false };
  }

  if (type) {
    filter.$or = [
      { type },
      { employmentType: type },
    ];
  }

  if (department) {
    filter.department = department;
  }

  if (q) {
    const regex = {
      $regex: escapeRegex(q),
      $options: "i",
    };

    filter.$and = [
      {
        $or: [
          { title: regex },
          { department: regex },
          { location: regex },
        ],
      },
    ];
  }

  const baseFilter = includeInactive
    ? {}
    : { isActive: { $ne: false } };

  const [jobs, total, departmentValues, typeValues] =
    await Promise.all([
      Job.find(filter)
        .sort(SORTS[sort] || SORTS.newest)
        .skip((page - 1) * JOBS_PAGE_SIZE)
        .limit(JOBS_PAGE_SIZE)
        .lean(),

      Job.countDocuments(filter),

      Job.distinct("department", baseFilter),

      Job.find(baseFilter)
        .select("type employmentType")
        .lean(),
    ]);

  const typeCounts = {};

  for (const job of typeValues) {
    const value = job.type || job.employmentType;
    if (value) {
      typeCounts[value] = (typeCounts[value] || 0) + 1;
    }
  }

  const types = Object.entries(typeCounts).map(
    ([value, count]) => ({ value, count })
  );

  const departments = departmentValues
    .filter(Boolean)
    .map((value) => ({
      value,
      count: typeValues.filter(
        (job) => job.department === value
      ).length,
    }));

  let finalJobs = jobs.map(normalizeJob);

  if (includeInactive && jobs.length) {
    const counts = await JobApplication.aggregate([
      {
        $match: {
          job: { $in: jobs.map((job) => job._id) },
        },
      },
      {
        $group: {
          _id: "$job",
          n: { $sum: 1 },
        },
      },
    ]);

    const countMap = new Map(
      counts.map((item) => [String(item._id), item.n])
    );

    finalJobs = finalJobs.map((job) => ({
      ...job,
      applicantCount:
        countMap.get(String(job._id)) || 0,
    }));
  }

  const totalPages = Math.max(
    Math.ceil(total / JOBS_PAGE_SIZE),
    1
  );

  return {
    jobs: serialize(finalJobs),
    total,
    page,
    totalPages,
    pageSize: JOBS_PAGE_SIZE,
    departments,
    types,
  };
}

export async function getJobById(
  id,
  { includeInactive = false } = {}
) {
  if (!mongoose.isValidObjectId(id)) return null;

  await dbConnect();

  const filter = { _id: id };

  if (!includeInactive) {
    filter.isActive = { $ne: false };
  }

  const job = await Job.findOne(filter).lean();

  return job ? serialize(normalizeJob(job)) : null;
}

export async function getApplicantsByJob(jobId) {
  if (!mongoose.isValidObjectId(jobId)) return [];

  await dbConnect();

  const apps = await JobApplication.find({
    job: jobId,
  })
    .sort({ createdAt: -1 })
    .lean();

  return serialize(apps);
}
