
import mongoose from "mongoose";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

async function getPost(slug) {
  if (mongoose.connection.readyState !== 1) {
    await mongoose.connect(process.env.MONGODB_URI);
  }

  const value = decodeURIComponent(slug);
  const conditions = [{ slug: value }];

  if (mongoose.isValidObjectId(value)) {
    conditions.push({
      _id: new mongoose.Types.ObjectId(value),
    });
  }

  return mongoose.connection.db.collection("posts").findOne({
    $or: conditions,
    status: { $ne: "draft" },
    published: { $ne: false },
    isPublished: { $ne: false },
  });
}

export default async function NewsDetailsPage({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) notFound();

  const image =
    post.image?.url ||
    post.image ||
    post.coverImage?.url ||
    post.coverImage ||
    post.thumbnail;

  const body = post.content || post.body || post.description || "";

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 md:py-16">
      <article className="mx-auto max-w-3xl rounded-2xl bg-white px-5 py-8 shadow-sm sm:px-8 md:px-12 md:py-12">

        {/* Back Button */}
        <Link
          href="/news"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-blue-600"
        >
          ← Back to News
        </Link>

        {/* Title */}
        <h1 className="mt-7 text-2xl font-bold leading-tight tracking-tight text-gray-900 sm:text-3xl md:text-4xl">
          {post.title}
        </h1>

        {/* Date */}
        {post.createdAt && (
          <div className="mt-5 flex items-center gap-2 text-sm text-gray-400">
            <span>Published on</span>
            <time>
              {new Date(post.createdAt).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "long",
                year: "numeric",
                timeZone: "Asia/Dhaka",
              })}
            </time>
          </div>
        )}

        {/* Image */}
        {typeof image === "string" && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt={post.title}
            className="mx-auto mt-8 block h-40 w-64 rounded-xl object-cover shadow-sm sm:h-48 sm:w-80"
          />
        )}

        {/* Divider */}
        <div className="my-8 border-t border-gray-100" />

        {/* Content */}
        <div className="whitespace-pre-line text-[15px] leading-8 text-gray-700 sm:text-base sm:leading-9">
          {body}
        </div>

        {/* Bottom Navigation */}
        <div className="mt-12 border-t border-gray-100 pt-6">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 rounded-lg bg-gray-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-600"
          >
            ← Explore More News
          </Link>
        </div>

      </article>
    </main>
  );
}
