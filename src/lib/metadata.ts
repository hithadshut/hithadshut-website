import type { Metadata } from "next";
import { site } from "./site";

type BuildMeta = {
  title: string;
  description: string;
  path: string; // e.g. "/services/building-mamad"
  /** A file in /public/visuals, 1200x675. Default: the site image, 1200x630. */
  ogImage?: string;
  /** Width and height, when ogImage is not from /public/visuals. */
  ogSize?: [number, number];
};

export function buildMetadata({
  title,
  description,
  path,
  ogImage,
  ogSize = ogImage ? [1200, 675] : [1200, 630],
}: BuildMeta): Metadata {
  const url = `${site.url}${path}`;
  const image = ogImage ?? site.ogImage;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        "he-IL": url,
        "x-default": url,
      },
    },
    openGraph: {
      type: "website",
      locale: "he_IL",
      url,
      siteName: site.name,
      title,
      description,
      images: [
        {
          url: image,
          width: ogSize[0],
          height: ogSize[1],
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
