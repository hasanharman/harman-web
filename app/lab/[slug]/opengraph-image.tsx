import { ImageResponse } from "next/og";

import { LAB_ITEMS, getLabItem } from "@/config/lab";
import { OG_SIZE, StageCard, TextCard, labStill, ogFonts, truncate } from "@/lib/og";

// Prerender every card at build time. Rendered on demand, a cold start (font
// fetches + Satori) can outlast X's crawler timeout, and the tweet then caches an
// empty card. No generateImageMetadata: with it, Next injects its own
// generateStaticParams that never sees the slug, so nothing gets prerendered.
export const dynamic = "force-static";
export const dynamicParams = false;
export const alt = "A component from the hasanharman.dev Lab";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return LAB_ITEMS.filter((item) => item.installable).map((item) => ({ slug: item.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getLabItem(slug);
  const card = {
    title: item?.title ?? "Lab",
    label: "Lab",
    description: item ? truncate(item.summary ?? item.description, 155) : null,
    meta: `hasanharman.dev/lab/${slug}`,
  };
  const still = item ? await labStill(slug) : null;

  return new ImageResponse(
    still && item ? <StageCard {...card} code={`<${item.importName} />`} image={still} /> : <TextCard {...card} />,
    {
      ...OG_SIZE,
      fonts: await ogFonts(),
    }
  );
}
