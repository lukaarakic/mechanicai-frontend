import { ImageResponse } from "next/og";
import { getPost, localCover, sanityImageUrl } from "@/app/lib/blog";
import { ogContentType, ogSize, renderOgCard } from "@/app/lib/og-card";
import { SITE_URL } from "@/app/lib/site";

export const alt = "A car repair guide from the DashClue blog.";
export const size = ogSize;
export const contentType = ogContentType;

type Props = { params: Promise<{ slug: string }> };

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/i;

// Posts use their cover, center-cropped from 16:9 to the OG size. A post
// without a cover gets a text card instead.
export default async function Image({ params }: Props) {
  const { slug } = await params;
  const post = SLUG.test(slug) ? await getPost(slug) : null;

  const local = post && localCover(post.slug);
  if (local) {
    const res = await fetch(`${SITE_URL}${local}`, {
      next: { revalidate: 3600 },
    });
    if (res.ok) {
      const data = Buffer.from(await res.arrayBuffer()).toString("base64");
      return new ImageResponse(
        (
          <div style={{ display: "flex", alignItems: "center", width: "100%", height: "100%" }}>
            <img
              src={`data:image/png;base64,${data}`}
              width={ogSize.width}
              height={(ogSize.width * 9) / 16}
              alt=""
            />
          </div>
        ),
        ogSize,
      );
    }
  }

  const cover = sanityImageUrl(post?.mainImage, ogSize.width, ogSize.height);
  if (cover) {
    const res = await fetch(cover.replace("auto=format", "fm=png"), {
      next: { revalidate: 3600 },
    });
    if (res.ok) {
      return new Response(await res.arrayBuffer(), {
        headers: { "Content-Type": ogContentType },
      });
    }
  }

  return renderOgCard({
    kicker: "The Blog",
    label: "Guides for drivers",
    titleLines: ["DashClue", "blog"],
    summary: post?.title ?? "Car repair guides, warning lights and maintenance advice.",
    footer: ["dashclue.com/blog", "Car repair guides", "Written for drivers"],
  });
}
