# SEO Ranking Plan: Moving Oryen Solutions from ~23 to the Top 5

_Based on the Google Search Console export for 14–15 Dec 2026 (last 24 hours, web search) and a review of this codebase._

---

## 1. What the report actually says

| Metric | Value | Meaning |
|---|---|---|
| Impressions | 37 | Very low volume. 24 hours of data is too little to judge trends. |
| Clicks | 0 | Expected: nothing ranks on page 1 for a real query yet. |
| Avg position | ~23.3 | Weighted: Desktop 31.2 (22 impr.) + Mobile 11.6 (15 impr.) |
| Top country | United States (19 of 37) | Most impressions come from US/EU searchers, **not India**. |

**"Average position 23.5" is a blend.** One strong page can't lift it while two blog posts sit at positions 34–43. To reach "top 5", fix each page/query pair separately:

| Page | Impr. | Position | Diagnosis |
|---|---|---|---|
| `/blog/outsourcing-software-development-to-india` | 14 | **34** | Head-term topic up against large, high-authority sites. The article is thin (~760 words). |
| `/blog/mobile-app-development-cost` | 13 | **19** | The intent matches, but prices are **INR only** while searchers are in the US and Europe. |
| `/` (home) | 8 | **13.6** | Brand query "oryen" ranks **#6.7**. Brand searches should be #1. |
| `/services/laravel-development-company` | 1 | **5** | Already top 5. Leave it alone. |
| `/blog/nextjs-vs-react` | 1 | 21 | Too little data. |

### Query signals worth noting
- `oryen` → position 6.67, and `oryon madurai` appears. **Google isn't confident about the brand entity yet**, so another "Oryon/Oryen" business competes for it.
- `cross platform app development cost`, `native app development cost`, `how much does react native app development cost in europe in 2026` (also searched in Polish) → people want **USD/EUR prices** and **sections for each platform**, and the post doesn't have them.
- `outsourcing software development to india` and 7 close variants (positions 31–43) → Google tests the page for many wordings but doesn't trust it for any of them.

---

## 2. Root causes found in the code

### 🔴 Critical

**2.1 The blog is orphaned: no internal links point to it.**
`components/layout/Navbar.tsx` and `components/layout/Footer.tsx` have no "Blog" link. The home page and service pages don't link to any post either. The only link to `/blog` is on `app/not-found.tsx`. Google weights pages by internal links, so the blog currently looks like a low-importance section.

**2.2 The content is thinner than what ranks.**
- Outsourcing post: ~760 words. Page-1 results for this query typically run 2,500–4,000 words, with cost tables, country comparisons and vendor checklists.
- Mobile cost post: ~670 words, with **only INR prices** even though 19 of 37 impressions are from the US.

**2.3 No real author (E-E-A-T).**
`blogPostingSchema()` in `lib/site.ts` sets `author` to the Organization. Google's helpful-content and E-E-A-T systems favour articles by a named person with visible experience, especially for "Your Money" topics like cost and outsourcing.

### 🟠 Important

**2.4 Every post has the same date and has never been updated.**
All 10 posts in `lib/blog/posts-*.ts` have `publishedAt` and `updatedAt` = `2026-11-06`. Cost guides with "2026" in the title should show fresh `updatedAt` dates when you update them.

**2.5 The brand entity is weak.**
- `sameAs` only lists Instagram and LinkedIn.
- `postalCode: "380001"` is Ahmedabad's general GPO code, not a real street address. Google matches NAP (Name, Address, Phone) across the web to confirm a business exists.
- No Google Business Profile is referenced.

**2.6 The site is new and has few backlinks.**
The posts are ~5 weeks old. On-page fixes alone won't get a new domain to top 5 for "outsourcing software development to india". That also needs links from other sites.

### 🟢 Already good (keep)
Canonicals, robots, sitemap with real `lastModified`, FAQ and Breadcrumb schema, OG images, AI-crawler access, static generation, and keyword-focused landing pages (the Laravel page is already #5).

---

## 3. What to change (prioritised)

### Priority 1: this week (code changes)

#### 3.1 Add the blog to site navigation and internal links
- **Navbar** (`components/layout/Navbar.tsx`): add `{ label: "Blog", href: routes.blog }`.
- **Footer** (`components/layout/Footer.tsx`): add "Blog" to the main links. Also add a "Popular guides" column linking the 3–4 key posts by **exact keyword anchor text**:
  - "Outsourcing software development to India"
  - "Mobile app development cost"
  - "Custom software development cost in India"
- **Home page** (`app/page.tsx`): add a "Guides & insights" section that links the 3 latest posts.
- **Service pages** (`app/services/_components/TopicalServicePage.tsx`, `lib/landing-pages.ts`): add a `relatedPosts` field to each landing page and render a "Further reading" block. For example:
  - `mobile-app-development` → `mobile-app-development-cost`
  - `enterprise-software-solutions` → `outsourcing-software-development-to-india`
- **Cost calculator** (`components/pages/CostCalculator.tsx`): link to the mobile-app and custom-software cost guides.

#### 3.2 Rewrite `mobile-app-development-cost` for a global audience (target: 19 → top 5)
In `lib/blog/posts-business.ts`:
- **metaTitle:** `Mobile App Development Cost 2026: Native vs Cross-Platform (USD, EUR, INR)`
- **metaDescription:** mention "$15,000–$150,000+", React Native, Flutter, and "US, Europe, India rates".
- **keyTakeaway:** lead with **USD** ranges, then EUR and INR.
- Add these H2 sections, matching the queries word for word:
  1. **"Cross-platform app development cost"**: a table by complexity in USD and EUR.
  2. **"Native app development cost (iOS and Android)"**: a separate table with the 1.6–1.9× multiplier explained.
  3. **"React Native app development cost in Europe, the US and India (2026)"**: hourly rates by region (US, Western Europe, Eastern Europe/Poland, India) and full project cost by region.
  4. **"Flutter vs React Native cost"**.
  5. **"Example cost breakdown"**: one realistic app (e.g. a booking app) with hours per phase × rate.
- Add 5–6 more FAQs:
  - "How much does a React Native app cost?"
  - "Is cross-platform cheaper than native?"
  - "How much does an app cost in Europe?"
  - "What is the hourly rate for app developers in India?"
- Target length: **2,000+ words**.
- Set `updatedAt` to the date you publish the change.
- Optional: a Polish or German version later. Searchers are already finding the page in Polish.

#### 3.3 Expand `outsourcing-software-development-to-india` (target: 34 → top 10, then top 5)
- **metaTitle:** `Outsourcing Software Development to India (2026 Guide): Costs, Risks & Tips`
- Use the query variants as H2s and H3s, written naturally:
  - "How to outsource software development to India: step by step"
  - "Software development outsourcing to India: cost in 2026": a table of hourly rates (India vs US, UK, Eastern Europe, LatAm, Philippines) and typical project costs in USD.
  - "India vs other outsourcing destinations": a comparison table.
  - "How to choose an outsourcing partner in India": a checklist that links to the existing `how-to-choose-software-development-company` post.
  - "Contract checklist": IP, NDA, payment milestones, exit clause, governing law.
  - "Outsourcing coding to India: common mistakes".
  - "A real engagement example": anonymised Oryen project, timeline and team size. **First-hand experience is the strongest E-E-A-T signal.**
- Expand FAQs to 8 or more (cost per hour, payment methods, legal jurisdiction, minimum engagement, time to start).
- Target length: **2,500–3,500 words**.
- Set `updatedAt`.

#### 3.4 Add a real author
1. Add an `author` object to `BlogPost` in `lib/blog/types.ts`: name, role, slug, LinkedIn URL, short bio.
2. Create an `/about/team/[slug]` page (or a section on the About page) with a photo, years of experience and real projects.
3. In `blogPostingSchema()` (`lib/site.ts`), output `author: { "@type": "Person", name, url, sameAs: [linkedin], worksFor: { "@id": "#organization" } }`.
4. Show "Written by … · Reviewed by …" with a short bio box on each post in `app/blog/[slug]/page.tsx`.

#### 3.5 Strengthen the brand entity (fixes `oryen` at #6.7 and the "oryon madurai" confusion)
- **Google Business Profile:** create and verify it with the **exact** same name, address and phone as `siteConfig`.
- **Real address:** replace `postalCode: "380001"` with the office's real pincode and add `streetAddress` to `organizationSchema()` and `localBusinessSchema()`.
- **More `sameAs` links:** add every real profile you create: Clutch, GoodFirms, DesignRush, Crunchbase, GitHub, X/Twitter, YouTube and the Google Business Profile URL.
- **More Organization schema:** add `foundingDate`, `founder` (Person), `numberOfEmployees` and `knowsAbout`, a list of your services.
- **Home `<title>`** (`app/page.tsx`): start with the brand, e.g. `Oryen Solutions – Custom Software & App Development Company`. This helps the brand query and the home page's position (13.6).

### Priority 2: next 2–4 weeks (authority and freshness)

#### 3.6 Earn backlinks (needed for competitive terms)
1. **Directory profiles with dofollow or brand links:** Clutch, GoodFirms, DesignRush, TopDevelopers, Sortlist, Crunchbase. Ask 3–5 past clients to leave reviews on Clutch.
2. **Guest articles** on dev and business blogs (Dev.to, Hashnode, Medium publications, Indian startup blogs). Link back to the outsourcing and cost guides.
3. **Linkable assets:** promote `/project-cost-calculator` as a free tool and the cost tables as citable data, e.g. "India developer rate report 2026".
4. **LinkedIn:** publish summaries of each guide from the founder's and the company's accounts, linking to the full article.
5. **Journalist-request platforms** (Qwoted, Featured.com, Help a B2B Writer): answer questions on outsourcing and app costs.

Goal: **20–30 quality referring domains in 60 days.**

#### 3.7 Keep the cost posts fresh
- Review rates quarterly and bump `updatedAt` only when the content really changes. The sitemap and `dateModified` already read from it.
- Show "Last updated: <date>" near the top of each post.

#### 3.8 Build topic clusters around what already gets impressions
New posts, each linking to the pillar post and to a service page:
- **Mobile cluster:** "React Native app development cost", "Flutter app development cost", "App maintenance cost", "PWA vs native app".
- **Outsourcing cluster:** "Hire dedicated developers in India", "Offshore vs nearshore development", "Fixed price vs time & materials", "Software outsourcing contract template".

Publish 1–2 posts a week with staggered `publishedAt` dates. Don't publish them all on one day.

### Priority 3: Search Console hygiene
- Resubmit `sitemap.xml` after these changes, and use **URL Inspection → Request indexing** for the 2 rewritten posts and the home page.
- Check **Pages → Indexing**: all 10 posts and 12 landing pages should be "Indexed".
- Check **Core Web Vitals** (mobile): the animated hero headline in `HeroSection.tsx` shouldn't hurt LCP or CLS.
- **Judge results on 28-day and 3-month ranges, not 24 hours.** At 37 impressions a day, one random impression at position 66 moves the average by about 1 position.

---

## 4. Realistic targets

| Query / page | Now | 30 days | 60–90 days | What drives it |
|---|---|---|---|---|
| `oryen`, `oryen solutions` (brand) | 6.7 | **1–3** | **1** | Business Profile, `sameAs`, brand-first title |
| Home page average | 13.6 | 8–10 | **≤5** for brand + Ahmedabad queries | Entity signals, internal links |
| `cross platform app development cost`, `react native app development cost europe` | 19–24 | 10–12 | **3–7** | USD/EUR rewrite, exact-match H2s, backlinks |
| `native app development cost` | 36 | 15–20 | **≤10** | Dedicated native section |
| `outsourcing software development to india` (+ variants) | 31–43 | 15–20 | **5–10** | 3,000-word rewrite, author, 20+ referring domains |
| Long-tail service terms (Laravel, Next.js, CRM, etc.) | 5–21 | **≤5** | **≤3** | Internal links from the blog to service pages |

> **Honest note:** top 5 for the **brand, long-tail and cost queries** is achievable in 1–3 months with the changes above. Top 5 for the **head term "outsourcing software development to india"** competes with large media and agency sites, and usually takes 3–6 months plus steady link building. On-page changes alone won't be enough for that one.

---

## 5. Checklist

**Code (this week)**
- [x] Add Blog to Navbar and Footer, plus a footer "Popular guides" column
- [x] Add a "Guides & insights" section to the home page
- [x] Add a "Further reading" block to service pages (posts chosen automatically from each post's `relatedServices`)
- [x] Rewrite `mobile-app-development-cost`: USD/EUR prices, sections for cross-platform, native and React Native in Europe, more FAQs, 2,000+ words
- [x] Expand `outsourcing-software-development-to-india`: costs, comparison tables, checklist, case example, 2,500+ words
- [ ] Add a Person author to the post type, schema and post UI, plus a team/author page
- [ ] Add the real address and extra `sameAs` links in `lib/site.ts`, and enrich Organization schema
- [x] Make the home `<title>` brand-first
- [x] Update `updatedAt` on edited posts and show "Last updated" in the UI

**Off-site (next 2–4 weeks)**
- [ ] Create and verify a Google Business Profile
- [ ] Create Clutch, GoodFirms, DesignRush and Crunchbase profiles and get client reviews
- [ ] Publish 4–6 guest articles or LinkedIn articles linking to the guides
- [ ] Publish 1–2 new cluster posts a week

**Search Console**
- [ ] Resubmit the sitemap and request indexing for the changed URLs
- [ ] Review the indexing report and Core Web Vitals
- [ ] Compare 28-day positions on each page every 2 weeks
