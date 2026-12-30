import mongoose from "mongoose";
import Link from "next/link";

export const dynamic = "force-dynamic";

async function getPosts() {
  if (mongoose.connection.readyState !== 1) {
    await mongoose.connect(process.env.MONGODB_URI);
  }

  return mongoose.connection.db
    .collection("posts")
    .find({
      status: { $ne: "draft" },
      published: { $ne: false },
      isPublished: { $ne: false },
    })
    .sort({ createdAt: -1 })
    .limit(30)
    .toArray();
}

export default async function NewsPage() {
  const posts = await getPosts();

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-bold">News</h1>

      {posts.length === 0 && <p className="mt-6">No news yet.</p>}

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => {
          const image =
            post.image?.url || post.image || post.coverImage?.url ||
            post.coverImage || post.thumbnail;

          return (
            <Link
              key={post._id.toString()}
              href={`/news/${post.slug || post._id.toString()}`}
              className="block overflow-hidden rounded-xl border hover:shadow-lg"
            >
              {typeof image === "string" && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={image} alt={post.title} className="h-48 w-full object-cover" />
              )}
              <div className="p-4">
                <h2 className="font-semibold">{post.title}</h2>
                {post.createdAt && (
                  <p className="mt-2 text-sm text-gray-500">
                    {new Date(post.createdAt).toLocaleDateString("en-GB", {
                      timeZone: "Asia/Dhaka",
                    })}
                  </p>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}