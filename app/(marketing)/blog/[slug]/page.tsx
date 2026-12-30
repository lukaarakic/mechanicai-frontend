import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { format } from "date-fns";
import PostBody from "@/app/components/blog/PostBody";
import ProblemSection from "@/app/components/seo/ProblemSection";
import { getPost, postCover } from "@/app/lib/blog";
import { SITE_URL } from "@/app/lib/site";

type Props = { params: Promise<{ slug: string }> };

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/i;

async function loadPost(slug: string) {
  if (!SLUG.test(slug)) return null;
  return getPost(slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await loadPost((await params).slug);
  if (!post) return {};

  // The share image comes from ./opengraph-image.tsx.
  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      siteName: "DashClue",
      title: post.title,
      description: post.description,
      publishedTime: post.publishedAt,
    },
  };
}

const BlogPost = async ({ params }: Props) => {
  const post = await loadPost((await params).slug);
  if (!post) notFound();

  const image = postCover(post, 1600);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    ...(image ? { image: new URL(image.src, SITE_URL).href } : {}),
    publisher: { "@type": "Organization", name: "DashClue", url: SITE_URL },
  };

  return (
    <article>
      <script
        type="application/ld+json"
        // Built from CMS fields; JSON.stringify output can't close the tag
        // because "<" is escaped below.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <header className="page-wrap pt-4 md:pt-6">
        <div className="flex flex-wrap items-center justify-between gap-x-4 text-base">
          <Link href="/blog" className="index-link">
            ← All posts
          </Link>
          <time dateTime={post.publishedAt} className="text-ink-muted">
            {format(post.publishedAt, "MMMM d, yyyy")}
          </time>
        </div>
        <h1 className="page-title section-rule mt-3 pt-6 text-[clamp(2.5rem,6vw,5.25rem)]">
          {post.title}
        </h1>
        <p className="mt-5 max-w-[60ch] text-xl leading-snug tracking-tight md:text-2xl">
          {post.description}
        </p>

        {image && (
          <Image
            src={image.src}
            alt={image.alt}
            width={1600}
            height={900}
            priority
            className="mt-8 aspect-video w-full rounded-sm border-2 border-ink object-cover"
          />
        )}
      </header>

      <div className="page-wrap py-8 md:py-12">
        <PostBody value={post.body ?? []} />
      </div>

      {(post.prevPost || post.nextPost) && (
        <nav aria-label="More posts" className="page-wrap">
          <div className="section-rule grid grid-cols-1 gap-x-8 py-4 sm:grid-cols-2">
            {post.prevPost ? (
              <Link
                href={`/blog/${post.prevPost.slug}`}
                className="index-link"
              >
                ← {post.prevPost.title}
              </Link>
            ) : (
              <span />
            )}
            {post.nextPost && (
              <Link
                href={`/blog/${post.nextPost.slug}`}
                className="index-link sm:justify-end sm:text-right"
              >
                {post.nextPost.title} →
              </Link>
            )}
          </div>
        </nav>
      )}

      <ProblemSection title="Not sure what&apos;s wrong with your car?">
        Describe it and get a free diagnosis in about 2 minutes.
      </ProblemSection>
    </article>
  );
};

export default BlogPost;
