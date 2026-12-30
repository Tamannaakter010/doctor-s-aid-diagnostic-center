import connectDB from "@/lib/mongodb";
import Discount from "@/models/Discount";
import { first, searchMatch, paging, plain } from "@/lib/queryUtils";

export const PAGE_SIZE = 9;
const FAR_FUTURE = new Date("9999-12-31");

const SORTS = {
  newest: { createdAt: -1, _id: 1 },
  "ending-soon": { endSort: 1, _id: 1 }, // offers with no end date go last
};

/** params: q, type (percentage|fixed), sort (newest|ending-soon), page */
export async function getOffersPage(params = {}) {
  await connectDB();

  const q = (first(params.q) ?? "").trim();
  const type = first(params.type);
  const sort = SORTS[first(params.sort)] ? first(params.sort) : "newest";
  const now = new Date();

  // only offers that are active right now
  const match = {
    isActive: { $ne: false },
    $and: [
      { $or: [{ startDate: null }, { startDate: { $lte: now } }] },
      { $or: [{ endDate: null }, { endDate: { $gte: now } }] },
    ],
  };
  if (q) match.$and.push(searchMatch(q, ["title", "name", "code", "description"]));
  if (type === "percentage" || type === "fixed") match.type = type;

  const total = await Discount.countDocuments(match);
  const { page, totalPages } = paging(params, total, PAGE_SIZE);

  const offers = total
    ? await Discount.aggregate([
        { $match: match },
        { $addFields: { endSort: { $ifNull: ["$endDate", FAR_FUTURE] } } },
        { $sort: SORTS[sort] },
        { $skip: (page - 1) * PAGE_SIZE },
        { $limit: PAGE_SIZE },
        {
          $project: {
            title: 1, name: 1, code: 1, description: 1,
            type: 1, value: 1, minAmount: 1, maxDiscount: 1, endDate: 1,
          },
        },
      ])
    : [];

  return { offers: plain(offers), total, totalPages, page, pageSize: PAGE_SIZE };
}