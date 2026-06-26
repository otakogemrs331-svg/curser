import Link from "next/link";
import Image from "next/image";
import { fetchPosts } from "@/lib/data";
import { formatDate } from "@/lib/utils";

export const metadata = {
  title: "Journal",
  description: "Trail reviews, nature narratives, and literary musings from Antigravity.",
};

export default async function BlogPage() {
  const posts = await fetchPosts();

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
      <div className="text-center">
        <p className="font-serif text-sm uppercase tracking-[0.3em] text-gold">
          The Antigravity Journal
        </p>
        <h1 className="heading-display mt-4 text-4xl md:text-5xl">
          Stories from the Trail
        </h1>
        <p className="text-body mx-auto mt-4 max-w-lg">
          Trail reviews, nature narratives, and literary musings for the outdoor bibliophile.
        </p>
      </div>

      {posts.length > 0 ? (
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="card-luxury group overflow-hidden p-0"
            >
              {post.cover_image && (
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={post.cover_image}
                    alt={`Cover image for ${post.title} — Antigravity Journal`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover luxury-transition group-hover:scale-105"
                  />
                </div>
              )}
              <div className="p-6">
                <p className="text-xs text-cream/60">
                  {post.published_at ? formatDate(post.published_at) : ""}
                  {" · "}
                  {post.author_name}
                </p>
                <h2 className="mt-2 font-serif text-xl text-cream luxury-transition group-hover:text-gold">
                  {post.title}
                </h2>
                {post.excerpt && (
                  <p className="text-body mt-3 line-clamp-3 text-sm">{post.excerpt}</p>
                )}
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="card-luxury mx-auto mt-16 max-w-md py-12 text-center">
          <p className="text-cream/60">
            No journal entries yet. Connect Supabase to publish live content.
          </p>
        </div>
      )}
    </div>
  );
}
