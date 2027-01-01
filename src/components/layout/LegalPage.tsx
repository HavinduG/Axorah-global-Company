import { notFound } from "next/navigation";
import { getHomePageData, getPageBySlug } from "@/lib/api";
import { Navbar } from "@/components/layout/Navbar";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { plainText } from "@/lib/text.mjs";

export async function LegalPage({ slug }: { slug: string }) {
  const [page, homeData] = await Promise.all([
    getPageBySlug(slug),
    getHomePageData(),
  ]);

  if (!page) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <BreadcrumbJsonLd items={[{ name: plainText(page.title.rendered), path: `/${slug}` }]} />
      <Navbar
        navItems={homeData?.acf?.nav_bar || []}
        logo={homeData?.acf?.header_logo ?? false}
      />
      <article className="max-w-3xl mx-auto px-6 pt-32 md:pt-40 pb-24">
        <h1
          className="text-3xl md:text-5xl font-medium tracking-tight mb-10"
          dangerouslySetInnerHTML={{ __html: page.title.rendered }}
        />
        <div
          dangerouslySetInnerHTML={{ __html: page.content.rendered }}
          className="text-gray-300 leading-relaxed break-words [&_h2]:text-2xl [&_h2]:font-medium [&_h2]:text-white [&_h2]:mt-12 [&_h2]:mb-4 [&_h3]:text-xl [&_h3]:text-white [&_h3]:mt-8 [&_h3]:mb-3 [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_li]:mb-2 [&_a]:underline"
        />
      </article>
    </main>
  );
}
