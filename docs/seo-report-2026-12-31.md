# ZenonTec SEO, GEO, AEO and analytics report

31 December 2026. Tested on a local production build that read live WordPress content. **Not deployed**, so nothing here is verified on production yet.

## Status

| Task | Status | Files changed | Production verification |
|---|---|---|---|
| GA4 lead tracking | Partially completed: code tested, GTM tag needs checking | `leadEvent.ts`, `Contact3DHero.tsx` | Pending deployment |
| Homepage canonical URL | Completed locally | `app/page.tsx` | Pending deployment |
| Homepage permanent redirect | Completed locally (308, one hop) | `next.config.ts` | Pending deployment. Live `/index` still returns 200 |
| Project contact buttons, 11/11 | Completed locally | `project/[slug]/page.tsx` | Pending deployment |
| SEO titles, 12/12 | Completed locally | `config/seo.ts`, `lib/seo.ts`, `lib/text.mjs`, `about/page.tsx`, `project/[slug]/page.tsx`, `layout.tsx` | Pending deployment |
| Meta descriptions, 12/12 | Completed locally | Same as titles | Pending deployment |
| WordPress duplicate URL analysis | Requires manual action (backend) | None | All 13 URLs still return 200 |
| Social media links | Completed locally: icons hidden. Requires manual action to add profiles | `config/social.ts`, `ContactHero.tsx`, `Footer.tsx` | Pending deployment |
| Organization schema | Completed locally | `seo/JsonLd.tsx`, `app/page.tsx` | Pending deployment |
| Breadcrumb schema | Completed locally | `seo/JsonLd.tsx`, all internal pages, `LegalPage.tsx` | Pending deployment |
| FAQ and AEO | Completed locally | `config/faqs.ts`, `ServicesClient.tsx` | Pending deployment |
| Final QA | Partially completed: live checks remain | None | Pending deployment |
| Production deployment | Blocked: needs authorization | None | Not deployed |

No WordPress content, plugin, ACF field, database or API was changed. GTM container, consent script, `robots.txt`, `llms.txt` and the sitemap code are untouched. No dependency was added.

## Titles and descriptions

Checked in the server HTML `<head>`. Each page also has one self-referencing canonical and matching Open Graph title, description, URL and image.

| Page | Title | Description | Length | Result |
|---|---|---|---:|---|
| `/about` | About ZenonTec \| IT and Digital Marketing in Sri Lanka | ZenonTec is a Sri Lanka-based IT solutions and digital marketing company building websites, software and campaigns for startups, SMEs and growing brands. | 153 | Pass |
| `/project/100px-lk-professional-portrait-photography-website-in-sri-lanka` | 100px.lk Portrait Photography Website \| ZenonTec | 100px.lk is a portrait photography studio website in Sri Lanka with package pages, galleries and online booking, designed and built by ZenonTec. | 144 | Pass |
| `/project/agani-fine-art-weddings-wedding-website-digital-marketing-project` | AGANI Fine Art Weddings Website \| ZenonTec | Website for AGANI Fine Art Weddings, a wedding photography and cinematography brand in Sri Lanka, with SEO, social media and Meta ads by ZenonTec. | 146 | Pass |
| `/project/asi-cargo-cargo-website-digital-marketingproject` | ASI Cargo Website and Quote Requests \| ZenonTec | ASI Cargo ships from the UAE to Sri Lanka. ZenonTec built its website for quotation requests and WhatsApp enquiries, with SEO and Meta ad campaigns. | 148 | Pass |
| `/project/aziyon-business-setup-website-seo-and-digitalmarketing-project` | Aziyon Business Setup Website and SEO \| ZenonTec | Website management, SEO, content updates and Zoho support for Aziyon, a UAE business setup and corporate services company, delivered by ZenonTec. | 145 | Pass |
| `/project/blush-e-commerce-website-and-full-digitalmarketing-project` | Blush E-Commerce Website and Marketing \| ZenonTec | Online store for Blush, a baby and kids clothing brand in Sri Lanka, with product collections, WhatsApp ordering, branding and Meta ads by ZenonTec. | 148 | Pass |
| `/project/ceylon-wedding-planners-by-savika-weddingplanning-seo-and-digital-marketing-project` | Ceylon Wedding Planners by Savika SEO \| ZenonTec | SEO, website content and digital marketing for Ceylon Wedding Planners by Savika, reaching couples in Sri Lanka and overseas Sri Lankan communities. | 148 | Pass |
| `/project/shizora-luxury-beauty-e-commerce-digitalmarketing-project` | Shizora Beauty E-Commerce Website \| ZenonTec | E-commerce website for Shizora, a Japanese beauty and skincare brand in the UAE, with product listings, SEO, branding and marketing by ZenonTec. | 144 | Pass |
| `/project/suraksha-life-healthcare-website-digitalmarketing-project` | Suraksha Life Healthcare Website \| ZenonTec | Healthcare and cancer awareness website for Suraksha Life in Sri Lanka, with service information, WhatsApp appointment enquiries and SEO by ZenonTec. | 149 | Pass |
| `/project/3d-interactive-experience` | 3D Animation Studio Website Concept \| ZenonTec | Website concept by ZenonTec for a 3D animation studio, with scroll-driven transitions, layered 3D visuals and responsive layouts. A demo, not client work. | 154 | Pass |
| `/project/axorahglobal-dynamic-web-concept` | AxorahGlobal Interactive Website Concept \| ZenonTec | AxorahGlobal is a ZenonTec design concept for an AI and software brand, exploring interactive motion, clear visual hierarchy and fast responsive pages. | 151 | Pass |
| `/project/motion-driven-landing-experience` | Motion Design for an Agency Landing Page \| ZenonTec | Landing page concept by ZenonTec for a creative agency, with scroll choreography, fluid section transitions and responsive layouts for every screen. | 148 | Pass |

A new project without an entry in `src/config/seo.ts` uses its WordPress title, first real paragraph and project image. The text helpers behind this have unit tests; no live project uses the fallback yet.

## Lead event tests

Run in headless Edge with the real consent banner. The WordPress reply was simulated and Google requests were blocked, so no fake enquiry or analytics hit was sent.

| Scenario | Expected | Actual |
|---|---:|---:|
| Saved, analytics accepted, form submitted three times at once | 1 | 1 (one request sent) |
| Saved, analytics rejected | 0 | 0 |
| Server error 500 | 0 | 0 |
| HTTP 200 without save confirmation | 0 | 0 |
| Validation error | 0 | 0 (no request sent) |

The event contains only `{ event: "zenon_lead_success" }`.

Limit: if WordPress saves an enquiry but the reply is lost, the visitor sees an error. Sending it again creates a second WordPress record, though still one event. Preventing the second record needs a backend change.

## Structured data

Schema.org Validator: 0 errors and 0 warnings on Home, Services, About, Contact, Refund Policy and two projects. All 19 pages contain exactly one valid JSON-LD block. Google Rich Results Test needs the deployed site.

Pages other than projects have breadcrumb data but no visible breadcrumb, to keep the design unchanged.

## Desktop, mobile and technical checks

| Check | Result |
|---|---|
| Production build and TypeScript | Pass |
| Lint | Fails with 47 existing problems. Same count and messages before the changes |
| Unit tests | 4 of 4 pass |
| 19 sitemap URLs | All 200, unique titles and descriptions, no noindex |
| Internal links | None broken |
| `/index` | 308 to `/` |
| Unknown project | 404 |
| `robots.txt`, `llms.txt`, `sitemap.xml` | 200, 19 sitemap URLs |
| 11 project buttons | Pass with desktop click, click at 390 px width, and keyboard |
| 15 FAQs | All questions and answers in server HTML. Mouse and keyboard pass at both widths |
| Layout and console | No sideways scrolling or console errors on the pages sampled |

A physical phone was not tested.

## Performance

PageSpeed could not be run (API quota, error 429), so there is no new score to compare with 98 and 99. Compressed page weight, live site against the new build:

| Page | HTML before / after | JavaScript before / after |
|---|---|---|
| Home | 97.8 / 98.0 KB | 290.4 / 289.9 KB |
| Services | 58.0 / 59.9 KB | 235.6 / 236.0 KB |
| Contact | 61.8 / 62.0 KB | 233.6 / 233.0 KB |
| 100px.lk project | 56.6 / 57.2 KB | 232.1 / 231.6 KB |

## WordPress duplicate URLs

The 13 URLs come from the 29 December Search Console review in the developer kit. On 31 December all returned 200 with no redirect. Twelve declare themselves canonical, and the CMS homepage declares none.

| WordPress URL | Frontend URL | Recommended action | Status |
|---|---|---|---|
| `https://web.zenontec.com/` | `https://www.zenontec.com/` | 301 redirect | Requires backend action |
| `https://web.zenontec.com/service-page/` | `https://www.zenontec.com/services` | 301 redirect | Requires backend action |
| `https://web.zenontec.com/project/100px-lk-professional-portrait-photography-website-in-sri-lanka/` | `https://www.zenontec.com/project/100px-lk-professional-portrait-photography-website-in-sri-lanka` | 301 redirect | Requires backend action |
| `https://web.zenontec.com/project/agani-fine-art-weddings-wedding-website-digital-marketing-project/` | `https://www.zenontec.com/project/agani-fine-art-weddings-wedding-website-digital-marketing-project` | 301 redirect | Requires backend action |
| `https://web.zenontec.com/project/asi-cargo-cargo-website-digital-marketingproject/` | `https://www.zenontec.com/project/asi-cargo-cargo-website-digital-marketingproject` | 301 redirect | Requires backend action |
| `https://web.zenontec.com/project/aziyon-business-setup-website-seo-and-digitalmarketing-project/` | `https://www.zenontec.com/project/aziyon-business-setup-website-seo-and-digitalmarketing-project` | 301 redirect | Requires backend action |
| `https://web.zenontec.com/project/blush-e-commerce-website-and-full-digitalmarketing-project/` | `https://www.zenontec.com/project/blush-e-commerce-website-and-full-digitalmarketing-project` | 301 redirect | Requires backend action |
| `https://web.zenontec.com/project/ceylon-wedding-planners-by-savika-weddingplanning-seo-and-digital-marketing-project/` | `https://www.zenontec.com/project/ceylon-wedding-planners-by-savika-weddingplanning-seo-and-digital-marketing-project` | 301 redirect | Requires backend action |
| `https://web.zenontec.com/project/shizora-luxury-beauty-e-commerce-digitalmarketing-project/` | `https://www.zenontec.com/project/shizora-luxury-beauty-e-commerce-digitalmarketing-project` | 301 redirect | Requires backend action |
| `https://web.zenontec.com/project/suraksha-life-healthcare-website-digitalmarketing-project/` | `https://www.zenontec.com/project/suraksha-life-healthcare-website-digitalmarketing-project` | 301 redirect | Requires backend action |
| `https://web.zenontec.com/project/3d-interactive-experience/` | `https://www.zenontec.com/project/3d-interactive-experience` | 301 redirect | Requires backend action |
| `https://web.zenontec.com/project/axorahglobal-dynamic-web-concept/` | `https://www.zenontec.com/project/axorahglobal-dynamic-web-concept` | 301 redirect | Requires backend action |
| `https://web.zenontec.com/project/motion-driven-landing-experience/` | `https://www.zenontec.com/project/motion-driven-landing-experience` | 301 redirect | Requires backend action |

`/service-page/` has no page content, only ACF data. Redirecting its public page does not affect that data in the REST API.

### Backend instructions

Back up first, and try this on staging. Save as `wp-content/mu-plugins/zenontec-www-redirects.php`. **This code has not been run.**

```php
<?php
// Sends public visitors from duplicate CMS pages to the matching www page.
add_action( 'template_redirect', function () {
    if ( is_user_logged_in() || is_preview() || is_feed() || is_paged() ) {
        return;
    }
    if ( is_front_page() ) {
        $path = '/';
    } elseif ( is_page( 'service-page' ) ) {
        $path = '/services';
    } elseif ( is_singular( 'project' ) ) {
        $path = '/project/' . get_post_field( 'post_name', get_queried_object_id() );
    } else {
        return;
    }
    wp_redirect( 'https://www.zenontec.com' . $path, 301 );
    exit;
}, 1 );
```

This hook only runs for public theme pages. Admin, login, REST API, contact form and media files do not use it, and previews are skipped. Afterwards, check:

1. Each of the 13 URLs redirects once to the page in the table.
2. `/wp-admin/`, a draft preview, `/wp-json/wp/v2/project`, an uploaded image and one contact form submission still work.

To undo it, delete the file. Browsers may remember a 301, so test in a private window.

## Remaining manual tasks

1. **Deploy.** Rollback point is commit `5a206ba` on `master`.
2. **GTM.** The developer kit describes a draft tag. In GTM-WHRMTZM2, confirm there is a Custom Event trigger named `zenon_lead_success` and a GA4 event tag `generate_lead` for `G-9HH03YE7B1` that requires `analytics_storage`. Check it in Preview with one real enquiry, then publish. In GA4, mark `generate_lead` as a key event.
3. **Social profiles.** Enter the official URLs in the existing WordPress social fields, or in `src/config/social.ts`. The icons then appear on Contact and in the footer.
4. **FAQ answers.** They restate the published services and terms pages. Have the business read the five in `src/config/faqs.ts`.
5. **WordPress redirects.** Apply the section above.
6. **After deployment.** Repeat the crawl, run PageSpeed and Rich Results Test, and request indexing of the homepage in Search Console.
7. **Pending pages.** AxorahGlobal, Privacy, Refund and Terms are technically indexable (200, self-canonical, no noindex). Whether Google has indexed them needs Search Console.

No approved project results were found, so none were added to project pages.

## Modified files

- Config: `next.config.ts`, `src/config/seo.ts`, `src/config/social.ts`, `src/config/faqs.ts` (last three new)
- Helpers: `src/lib/seo.ts`, `src/lib/text.mjs`, `src/lib/text.test.mjs`, `src/lib/leadEvent.ts` (new), `src/lib/types.ts`
- Pages in `src/app`: `layout.tsx`, `page.tsx`, `about/page.tsx`, `contact/page.tsx`, `services/page.tsx`, `services/ServicesClient.tsx`, `work/page.tsx`, `project/[slug]/page.tsx`
- Components: `seo/JsonLd.tsx` (new), `contact/Contact3DHero.tsx`, `contact/ContactHero.tsx`, `layout/Footer.tsx`, `layout/LegalPage.tsx`
- This report
