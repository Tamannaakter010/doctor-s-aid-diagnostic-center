import mongoose from "mongoose";
import connectDB from "@/lib/mongodb";
import Test from "@/models/Test";
import Category from "@/models/Category";

export const PAGE_SIZE = 12;

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const toNumber = (v) => {
  if (v === undefined || v === null || v === "") return undefined;
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 ? n : undefined;
};

const first = (v) => (Array.isArray(v) ? v[0] : v);

// price the patient actually pays: discountPrice if set, otherwise price
const FINAL_PRICE = {
  $cond: [{ $gt: ["$discountPrice", 0] }, "$discountPrice", "$price"],
};

const SORTS = {
  popular: { isPopular: -1, createdAt: -1, _id: 1 },
  "price-asc": { finalPrice: 1, _id: 1 },
  "price-desc": { finalPrice: -1, _id: 1 },
  name: { name: 1, _id: 1 },
};

const EMPTY = { tests: [], total: 0, totalPages: 1, page: 1, pageSize: PAGE_SIZE };

export async function getTestCategories() {
  await connectDB();

  const [counts, categories] = await Promise.all([
    Test.aggregate([
      { $match: { isActive: { $ne: false } } },
      { $group: { _id: "$category", count: { $sum: 1 } } },
    ]),
    Category.find({ isActive: { $ne: false } }).sort({ name: 1 }).lean(),
  ]);

  const countMap = new Map(counts.map((c) => [String(c._id), c.count]));

  return categories
    .map((c) => ({
      _id: String(c._id),
      name: c.name,
      slug: c.slug,
      count: countMap.get(String(c._id)) ?? 0,
    }))
    .filter((c) => c.count > 0);
}

/**
 * params (all optional, straight from the URL):
 * q, category (slug), sort, page, min, max, nofast=1, popular=1
 */
export async function getTestsPage(params = {}) {
  await connectDB();

  const q = (first(params.q) ?? "").trim();
  const categorySlug = first(params.category) ?? "";
  const sort = SORTS[first(params.sort)] ? first(params.sort) : "popular";
  const min = toNumber(first(params.min));
  const max = toNumber(first(params.max));
  const noFasting = first(params.nofast) === "1";
  const popularOnly = first(params.popular) === "1";
  const requestedPage = Math.max(1, parseInt(first(params.page), 10) || 1);

  const match = { isActive: { $ne: false } };

  if (q) {
    const rx = new RegExp(escapeRegex(q), "i");
    match.$or = [{ name: rx }, { shortName: rx }, { description: rx }, { keywords: rx }];
  }

  if (categorySlug) {
    const cat = await Category.findOne({ slug: categorySlug }).select("_id").lean();
    if (!cat) return { ...EMPTY, categories: await getTestCategories() };
    match.category = new mongoose.Types.ObjectId(String(cat._id));
  }

  if (noFasting) match.fastingRequired = { $ne: true };
  if (popularOnly) match.isPopular = true;

  const base = [{ $match: match }, { $addFields: { finalPrice: FINAL_PRICE } }];

  const priceMatch = {};
  if (min !== undefined) priceMatch.$gte = min;
  if (max !== undefined) priceMatch.$lte = max;
  if (Object.keys(priceMatch).length) base.push({ $match: { finalPrice: priceMatch } });

  const [countRes, categories] = await Promise.all([
    Test.aggregate([...base, { $count: "total" }]),
    getTestCategories(),
  ]);

  const total = countRes[0]?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(requestedPage, totalPages);

  const tests = total
    ? await Test.aggregate([
        ...base,
        { $sort: SORTS[sort] },
        { $skip: (page - 1) * PAGE_SIZE },
        { $limit: PAGE_SIZE },
        {
          $lookup: {
            from: Category.collection.name,
            localField: "category",
            foreignField: "_id",
            as: "category",
          },
        },
        { $unwind: { path: "$category", preserveNullAndEmptyArrays: true } },
        {
          $project: {
            name: 1,
            slug: 1,
            shortName: 1,
            sampleType: 1,
            reportTime: 1,
            fastingRequired: 1,
            fastingHours: 1,
            isPopular: 1,
            price: 1,
            discountPrice: 1,
            finalPrice: 1,
            "category.name": 1,
            "category.slug": 1,
          },
        },
      ])
    : [];

  return {
    tests: JSON.parse(JSON.stringify(tests)),
    total,
    totalPages,
    page,
    pageSize: PAGE_SIZE,
    categories,
  };
}