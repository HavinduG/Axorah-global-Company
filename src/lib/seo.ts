import type { Metadata } from "next";
import { PROJECT_SEO, type PageSeo } from "@/config/seo";
import type { WordPressProject } from "@/lib/types";
import { plainText, summary } from "@/lib/text.mjs";
import { wpImageSrc, type WpImageLike } from "@/lib/wpImage";

/** Canonical comes from the root layout ("./" = the current route). */
export function pageMetadata({ title, description }: Partial<PageSeo>, image?: WpImageLike | null): Metadata {
  const img = wpImageSrc(image, 1200);
  return {
    title,
    description,
    // Replaces the layout's openGraph entirely, so its shared fields are repeated.
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: "ZenonTec",
      url: "./",
      title,
      description,
      images: img ? [{ url: img.src, width: img.width, height: img.height }] : undefined,
    },
  };
}

export function projectMetadata(project: WordPressProject): Metadata {
  const { acf, title, slug } = project;
  // Undefined fields inherit the site-wide defaults from the root layout.
  const seo = PROJECT_SEO[slug] ?? {
    title: plainText(title.rendered || acf.project_name) || undefined,
    description: summary(acf.project_description) || undefined,
  };
  return pageMetadata(seo, acf.project_image || acf.project_gallery?.[0]);
}
