import { getHomePageData } from '@/lib/api';
import { Navbar } from '@/components/layout/Navbar';
import AboutClient from './AboutClient';
import { ABOUT_SEO } from '@/config/seo';
import { pageMetadata } from '@/lib/seo';
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd';

export async function generateMetadata() {
    // Same request as the page below, so it is not fetched twice.
    const data = await getHomePageData();
    const image = data?.acf.about_small_images_?.[0]?.about_image;
    return pageMetadata(ABOUT_SEO, image && typeof image === 'object' ? image : null);
}

export default async function AboutPage() {
    const data = await getHomePageData();

    if (!data) {
        return (
            <div className="flex items-center justify-center h-screen bg-black text-white">
                <p>Failed to load content. Please check the WordPress connection.</p>
            </div>
        );
    }

    const { acf } = data;

    return (
        <main className="min-h-screen bg-black">
            <BreadcrumbJsonLd items={[{ name: 'About', path: '/about' }]} />
            <Navbar navItems={acf.nav_bar} logo={acf.header_logo} />
            <AboutClient
                mainTitle={acf.about_main_title}
                sectionTitle={acf.about_section_title}
                smallDescription={acf.about_small_description}
                images={acf.about_small_images_}
            />
        </main>
    );
}
