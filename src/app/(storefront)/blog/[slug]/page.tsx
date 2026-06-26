import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { fetchPostBySlug } from "@/lib/data";
import { formatDate } from "@/lib/utils";
import { IconArrowLeft } from "@/components/icons";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await fetchPostBySlug(slug);

  if (!post) {
    return { title: "Post Not Found" };
  }

  return {
    title: post.title,
    description: post.excerpt ?? post.content.slice(0, 160),
    openGraph: {
      title: post.title,
      description: post.excerpt ?? undefined,
      images: post.cover_image ? [{ url: post.cover_image }] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await fetchPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl px-6 py-12 lg:px-8">
      <Link
        href="/blog"
        className="link-luxury mb-8 inline-flex items-center gap-2 font-serif text-sm uppercase tracking-widest"
      >
        <IconArrowLeft className="h-4 w-4" />
        Back to Journal
      </Link>

      {post.cover_image && (
        <div className="relative mb-10 aspect-[21/9] overflow-hidden rounded-sm border border-cream/10">
          <Image
            src={post.cover_image}
            alt={`Featured image for ${post.title} — Antigravity nature journal`}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
            priority
          />
        </div>
      )}

      <header>
        <p className="font-serif text-sm uppercase tracking-widest text-gold">
          {post.author_name}
          {post.published_at && ` · ${formatDate(post.published_at)}`}
        </p>
        <h1 className="heading-section mt-4 text-3xl md:text-4xl">{post.title}</h1>
        {post.excerpt && (
          <p className="text-body mt-6 text-lg italic text-cream/70">{post.excerpt}</p>
        )}
      </header>

      <div className="text-body mt-10 whitespace-pre-line leading-relaxed">
        {post.content}
      </div>
    </article>
  );
}
