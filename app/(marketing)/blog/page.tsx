import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import { getPosts, sanityImageUrl } from "@/app/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Car repair tips, warning light guides and maintenance advice from DashClue.",
  alternates: { canonical: "/blog" },
};

const Blog = async () => {
  const posts = await getPosts();

  return (
    <>
      <header className="bg-accent text-accent-ink">
        <div className="page-wrap pt-4 pb-8 md:pb-12">
          <h1 className="page-title">Blog</h1>
          <p className="mt-5 max-w-xl leading-snug md:text-xl">
            Car repair tips, warning light guides and maintenance advice.
          </p>
        </div>
      </header>

      {posts.length === 0 ? (
        <p className="page-wrap py-12 text-xl text-ink-muted">No posts yet. Check back soon.</p>
      ) : (
        <ul className="page-wrap">
          {posts.map((post) => {
            const image = sanityImageUrl(post.mainImage, 800);
            return (
              <li key={post.slug} className="section-rule first:border-0">
                <Link
                  href={`/blog/${post.slug}`}
                  className="page-split group items-start"
                >
                  {image && (
                    <Image
                      src={image}
                      alt={post.imageAlt ?? ""}
                      width={800}
                      height={450}
                      className="aspect-video w-full rounded-sm border-2 border-ink object-cover"
                    />
                  )}
                  <div className="only:col-span-full">
                    <time
                      dateTime={post.publishedAt}
                      className="text-base text-ink-muted"
                    >
                      {format(post.publishedAt, "MMMM d, yyyy")}
                    </time>
                    <h2 className="section-heading mt-2 text-[clamp(2rem,4vw,3.25rem)] group-hover:underline">
                      {post.title}
                    </h2>
                    <p className="mt-4 max-w-[65ch] text-ink-muted">
                      {post.description}
                    </p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
};

export default Blog;
