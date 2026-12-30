
import connectDB from "@/lib/mongodb";
import Package from "@/models/Package";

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

// how many tests the package includes (works even if `tests` is missing)
const TEST_COUNT = { $cond: [{ $isArray: "$tests" }, { $size: "$tests" }, 0] };

const SORTS = {
  popular: { isPopular: -1, createdAt: -1, _id: 1 },
  "price-asc": { finalPrice: 1, _id: 1 },
  "price-desc": { finalPrice: -1, _id: 1 },
  "tests-desc": { testCount: -1, _id: 1 },
  name: { name: 1, _id: 1 },
};

/**
 * params (all optional, straight from the URL):
 * q, sort, page, min, max, mintests, popular=1
 */
export async function getPackagesPage(params = {}) {
  await connectDB();

  const q = (first(params.q) ?? "").trim();
  const sort = SORTS[first(params.sort)] ? first(params.sort) : "popular";
  const min = toNumber(first(params.min));
  const max = toNumber(first(params.max));
  const minTests = toNumber(first(params.mintests));
  const popularOnly = first(params.popular) === "1";
  const requestedPage = Math.max(1, parseInt(first(params.page), 10) || 1);

  const match = { isActive: { $ne: false } };

  if (q) {
    const rx = new RegExp(escapeRegex(q), "i");
    match.$or = [{ name: rx }, { description: rx }, { keywords: rx }];
  }

  if (popularOnly) match.isPopular = true;

  const base = [
    { $match: match },
    { $addFields: { finalPrice: FINAL_PRICE, testCount: TEST_COUNT } },
  ];

  const priceMatch = {};
  if (min !== undefined) priceMatch.$gte = min;
  if (max !== undefined) priceMatch.$lte = max;
  if (Object.keys(priceMatch).length) base.push({ $match: { finalPrice: priceMatch } });

  if (minTests !== undefined) base.push({ $match: { testCount: { $gte: minTests } } });

  const countRes = await Package.aggregate([...base, { $count: "total" }]);
  const total = countRes[0]?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(requestedPage, totalPages);

  const packages = total
    ? await Package.aggregate([
        ...base,
        { $sort: SORTS[sort] },
        { $skip: (page - 1) * PAGE_SIZE },
        { $limit: PAGE_SIZE },
        {
          $project: {
            name: 1,
            slug: 1,
            description: { $substrCP: [{ $ifNull: ["$description", ""] }, 0, 160] },
            reportTime: 1,
            isPopular: 1,
            price: 1,
            discountPrice: 1,
            finalPrice: 1,
            testCount: 1,
          },
        },
      ])
    : [];

  return {
    packages: JSON.parse(JSON.stringify(packages)),
    total,
    totalPages,
    page,
    pageSize: PAGE_SIZE,
  };
}