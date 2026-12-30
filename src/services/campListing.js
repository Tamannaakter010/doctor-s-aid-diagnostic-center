
import connectDB from "@/lib/mongodb";
import mongoose from "mongoose";
import { first, searchMatch, paging, plain } from "@/lib/queryUtils";

export const PAGE_SIZE = 9;

const SORTS = {
  soonest: { date: 1, _id: 1 },
  latest: { date: -1, _id: 1 },
};

export async function getCampsPage(params = {}) {
  await connectDB();

  const db = mongoose.connection.db;
  const collection = db.collection("camps");

  const q = (first(params.q) ?? "").trim();
  const whenParam = first(params.when);

  const when =
    whenParam === "past" || whenParam === "all"
      ? whenParam
      : "upcoming";

  const defaultSort = when === "past" ? "latest" : "soonest";

  const sortParam = first(params.sort);
  const sort = SORTS[sortParam] ? sortParam : defaultSort;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const match = {
    isActive: { $ne: false },
  };

  if (when === "upcoming") {
    match.date = { $gte: today };
  }

  if (when === "past") {
    match.date = { $lt: today };
  }

  if (q) {
    Object.assign(
      match,
      searchMatch(q, ["title", "name", "location", "venue", "description"])
    );
  }

  const total = await collection.countDocuments(match);

  const { page, totalPages } = paging(params, total, PAGE_SIZE);

  const camps = total
    ? await collection
        .find(match)
        .sort(SORTS[sort])
        .skip((page - 1) * PAGE_SIZE)
        .limit(PAGE_SIZE)
        .toArray()
    : [];

  return {
    camps: plain(camps),
    total,
    totalPages,
    page,
    pageSize: PAGE_SIZE,
    defaultSort,
  };
}
