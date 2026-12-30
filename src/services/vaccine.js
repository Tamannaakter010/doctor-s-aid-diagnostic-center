import mongoose from "mongoose";
import dbConnect from "@/lib/mongodb";
import Vaccine from "@/models/Vaccine";
import { escapeRegex, toInt } from "@/lib/queryUtils";

export const VACCINES_PAGE_SIZE = 12;

const SORTS = {
  name: { name: 1 },
  price: { price: 1, name: 1 },
  newest: { createdAt: -1 },
};

const str = (v) => (Array.isArray(v) ? v[0] : v);
const serialize = (v) => JSON.parse(JSON.stringify(v));

export async function getVaccinesPage(searchParams = {}, { includeInactive = false } = {}) {
  await dbConnect();

  const q = str(searchParams.q);
  const category = str(searchParams.category);
  const sort = str(searchParams.sort) || "name";
  const page = toInt(str(searchParams.page), 1);

  const filter = {};
  if (!includeInactive) filter.isActive = true;
  if (category) filter.category = category;
  if (q) filter.name = { $regex: escapeRegex(q), $options: "i" };

  const [vaccines, total, categories] = await Promise.all([
    Vaccine.find(filter)
      .sort(SORTS[sort] || SORTS.name)
      .skip((page - 1) * VACCINES_PAGE_SIZE)
      .limit(VACCINES_PAGE_SIZE)
      .lean(),
    Vaccine.countDocuments(filter),
    Vaccine.distinct("category", includeInactive ? {} : { isActive: true }),
  ]);

  return {
    vaccines: serialize(vaccines),
    total,
    page,
    pages: Math.max(Math.ceil(total / VACCINES_PAGE_SIZE), 1),
    pageSize: VACCINES_PAGE_SIZE,
    categories: categories.filter(Boolean).sort(),
  };
}

export async function getVaccineBySlug(slug) {
  await dbConnect();
  const match = mongoose.isValidObjectId(slug) ? { _id: slug } : { slug };
  const v = await Vaccine.findOne({ ...match, isActive: true }).lean();
  return v ? serialize(v) : null;
}

export async function getVaccineById(id, { includeInactive = false } = {}) {
  if (!mongoose.isValidObjectId(id)) return null;
  await dbConnect();
  const filter = { _id: id };
  if (!includeInactive) filter.isActive = true;
  const v = await Vaccine.findOne(filter).lean();
  return v ? serialize(v) : null;
}