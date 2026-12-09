import OpenGraphImage, { generateStaticParams as openGraphStaticParams } from "./opengraph-image";
import { OG_SIZE } from "@/lib/og";

// Next reads image exports statically, so re-declare rather than `export … from`.
export const dynamic = "force-static";
export const dynamicParams = false;
export const alt = "A component from the hasanharman.dev Lab";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return openGraphStaticParams();
}

export default function Image(props: Parameters<typeof OpenGraphImage>[0]) {
  return OpenGraphImage(props);
}
