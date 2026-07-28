import Studio from "./Studio";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Mat Designer — Design Your Own Branded Mat",
  description:
    "Design a custom branded entrance mat online: choose the size, material, carpet colour and rubber edge, add your logo and lettering, and see the price update live.",
  path: "/mat-builder/studio",
  image: "/images/products/mats/mugg-and-bean.webp",
});

export default function StudioPage() {
  return <Studio />;
}
