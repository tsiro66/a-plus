# SEO Plan — a-plus.gr

Site: **A+ ΜΗΧΑΝΙΚΟΙ** (a-plus.gr) — πολιτικοί μηχανικοί & αρχιτέκτονες, Νέα Ιωνία / Αθήνα
Stack: Astro 7 (static/prerendered) + Cloudflare, content via Pages CMS (`src/content/*.json`)
Market: Greece, Greek-language only. Social media: none yet (excluded from this plan).

---

## 0. Current state

**Already in place (keep):**
- Sitemap (`sitemap-index.xml`) + `robots.txt` pointing to it
- Canonical URLs, Open Graph + Twitter card tags, `og:locale=el_GR`
- `lang="el"`, meta descriptions on /about, /services, /404
- One H1 per page, clean URL structure, prerendered HTML
- Astro image optimization (webp, responsive widths, immutable caching)
- Contact form with spam honeypot + server-side validation

**Main gaps:** no `og:image`, no structured data (JSON-LD), keyword-free titles, thin content (4 projects, 4 one-paragraph services), no local SEO presence, project descriptions missing from meta, LCP image lazy-loaded on homepage.

---

## Phase 1 — Fixes & foundations (quick, ~half a day)

### 1.1 Bugs that hurt SEO directly
| # | Issue | Where | Fix |
|---|-------|-------|-----|
| 1 | No `og:image` while `twitter:card=summary_large_image` → empty share cards in Viber/WhatsApp/Messenger (main sharing channels in Greece) | `src/layouts/MainLayout.astro` | Create branded 1200×630 default image (e.g. from the hero render of the Χαλκηδόνα project); add `og:image` + `og:image:alt` + `twitter:image` |
| 2 | Homepage hero (LCP element) has `loading="lazy"` → bad LCP / Core Web Vitals | `src/pages/index.astro` (~line 56) | `loading="eager" fetchpriority="high"` (already done correctly on project lead images) |
| 3 | Project pages don't pass `description` → generic meta description | `src/pages/work/[slug].astro` line 46 | Pass `project.data.description` to `MainLayout` |
| 4 | `workText: " "` renders an empty paragraph | `src/content/pages/home.json` | Remove or write a real intro sentence for the works section |

### 1.2 Title & meta restructure
- Current pattern `A+ | {title}` carries **zero keywords**. Homepage is `A+ | Αρχική`.
- Proposed titles (≤60 chars target):
  - Home: `A+ Μηχανικοί | Μελέτη, Κατασκευή Κτιρίων — Νέα Ιωνία, Αθήνα`
  - Services: `Υπηρεσίες | Ενισχύσεις, Νέες Οικοδομές, Ανακαινίσεις | A+`
  - Work index: `Έργα | Κατασκευές Κατοικιών & Κτιρίων | A+`
  - Projects: `{ProjectName} | {Τύπος} στο {Περιοχή} | A+` — current titles like `Ανακούς / Κτήριο κατοικιών / Νέα Φιλαδέλφεια / Αττική` get truncated; restructure with location first-tail.
- Homepage meta description → add location + services keywords: `Πολιτικοί μηχανικοί και αρχιτέκτονες στη Νέα Ιωνία, Αθήνα. Μελέτη, αδειοδότηση, επίβλεψη και κατασκευή κτιρίων, ενισχύσεις φέροντος, ανακαινίσεις.`
- Add: `theme-color` (#333D1E), `og:image:alt`, `og:type="article"` + `article:published_time` on project pages, `initial-scale=1` in viewport meta.

### 1.3 Search engine setup (no code)
- [ ] Verify site in **Google Search Console** (DNS TXT record for a-plus.gr), submit `sitemap-index.xml`
- [ ] Bing Webmaster Tools (import from GSC)
- [ ] Request indexing for the 11 URLs after fixes go live
- [ ] Set up **cookieless analytics** (Cloudflare Web Analytics — free, no cookies, matches the site's "no tracking" privacy stance; disclose in privacy policy)

---

## Phase 2 — Structured data (JSON-LD) (~1 day)

Highest ranking lever for a local services firm. Add via a small component included in `MainLayout` / pages:

1. **`HomeAndConstructionBusiness`** (or `GeneralContractor`) on every page:
   - name: `A+ ΜΗΧΑΝΙΚΟΙ`, url, logo, image
   - address: Ακριτών 37, Νέα Ιωνία, 142 34, Αττική (add geo coordinates)
   - phone `+30 211 118 8928`, email, `areaServed: Αθήνα, Αττική`
   - `sameAs`: (empty until social/profiles exist — Google Business Profile, ΤΕΕ registry link)
2. **`Person`** × 7 on `/about` — bios, roles, affiliations already exist in `src/content/pages/about.json`. Strong E-E-A-T signal (team of licensed engineers = YMYL-adjacent trust).
3. **`BreadcrumbList`** on project pages (`Έργα > {project}`).
4. **`ImageObject` / gallery** markup on project pages.
5. **FAQ-style Q&A on services** with `FAQPage` schema — content already exists (ΚΑΝ.ΕΠΕ., αδειοδότηση, ενισχύσεις). Eligible for rich results in Greek SERPs where competition is low.

---

## Phase 3 — Local SEO (biggest lead-gen lever, ~half a day)

For construction/engineering firms, Google Maps typically converts better than organic search:

- [ ] **Google Business Profile**: category e.g. «Γενικός Εργολάβος» / «Πολιτικός Μηχανικός», address, phone, hours, photos (upload the 4 project photos), services list, area served
- [ ] Link the website from the profile; add the Maps `place_id`/CID to business schema
- [ ] **NAP consistency**: fix the hardcoded placeholder `+30 210 000 0000` in the mobile menu (`src/components/Navbar.astro:155` — drive from `contact.json`); show the full street address in the footer (currently just «Νέα Ιωνία, Ελλάδα»)
- [ ] Local directories/citations: ΤΕΕ / Μητρώο Μηχανικών profile, Χρυσός Οδηγός, vrisko/ turismo directories, Google Maps pin — consistent name/address/phone everywhere
- [ ] Reviews: ask past clients (κύριοι έργων) for Google reviews; add a testimonials section on the site (social proof without social media)
- [ ] Consider a lazy-loaded Google Maps embed or a "Directions" link on `/contact`

---

## Phase 4 — Content expansion (ongoing)

**Problem: thin content.** 4 projects with 1–2 sentences each, 4 services as single paragraphs. That limits both rankings and conversion.

### 4.1 Service subpages (priority)
Split `/services` into keyword landing pages (each 300+ words):
- `/enisxysis-fertonos` — Ενισχύσεις φέροντος οργανισμού (ΚΑΝ.ΕΠΕ. — highly specialized, low competition, the firm's stated specialty)
- `/nea-kataskevi-ikodomiki-adeia` — Νέες κατασκευές & οικοδομικές άδειες
- `/anakainisi` — Ανακαινίσεις κατοικιών & επαγγελματικών χώρων
- `/apotyposeis-istorikon-ktirion` — Αποτυπώσεις ιστορικών κτιρίων
Keep `/services` as an overview hub linking to each.

### 4.2 Project pages as case studies
Enrich `src/content/projects/*.json` schema with: `location` (structured), `area` (m²), `floors`, `scope`, `status`, `yearCompleted`, and 2–3 paragraphs of narrative per project. Long-tail targets like «κατασκευή πολυτελής κατοικίας Βοιωτία», «πενταώροφο κτήριο κατοικιών Νέα Χαλκηδόνα». Add prev/next project navigation.

### 4.3 Blog / guides (ongoing, 1–2 posts/month)
The team already has the expertise in writing (see bios). Topics with real Greek search demand:
- «Τι είναι η ενίσχυση φέροντος οργανισμού και πότε απαιτείται»
- «Οικοδομική άδεια βήμα προς βήμα: έγγραφα, κόστος, χρόνοι»
- «ΚΑΝ.ΕΠΕ. απλούστευμένος: οδηγός για ιδιοκτήτες»
- «Ενεργειακή ταυτότητα κτιρίου: τι πρέπει να ξέρετε»
- «Σεισμός και το κτίριό μου: πότε χρειάζεται στατική επάρκεια»
- «Σοφίτα / πατάρι: νομιμότητα και διαδικασία τακτοποίησης»
Format as `src/content/blog/` collection (add to `content.config.ts`), list at `/blog`.

### 4.4 Image alt text
Replace auto-generated «— φωτογραφία 2» alt strings (`src/pages/work/[slug].astro`) with real descriptions: add optional `alt` array to the projects schema; fallback to current pattern. Also rename raw assets (`viberimage2026-…jpg`, `Στιγμιότυπο οθόνης…png`) before importing — hygiene only, Astro hashes public URLs.

### 4.5 Sitemap freshness
Add `lastmod` to sitemap URLs (sitemap integration option; use project `dateStart`/content mtime). Keep `robots.txt` as is.

---

## Phase 5 — Performance & sharing polish (optional, half a day)

Items that support SEO via Core Web Vitals and link sharing:
- **Fonts**: 4 families × italic+normal variants ship (~12 woff2 files). Drop unused italic/weights; Geom needs only greek subset.
- **Security/quality headers** in `dist` `_headers`: HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`.
- **Favicon set**: apple-touch-icon (180px PNG) + `site.webmanifest` with maskable icon; current set is svg+ico only.
- **Form spam hardening** (protects the Resend quota behind the contact endpoint): Cloudflare Turnstile (free, privacy-friendly) or KV rate limit.
- Consider `/en` English version + `hreflang` only if international clients become a goal — otherwise skip.

---

## Keyword targets (Greek)

| Intent | Example queries | Target page |
|---|---|---|
| Specialty | ενίσχυση φέροντος οργανισμού, ΚΑΝ.ΕΠΕ., στατική επάρκεια κτιρίου | /enisxysis (new) |
| Core service | μελέτη κατασκευή κτιρίου, πολιτικός μηχανικός Αθήνα, αρχιτέκτονας Νέα Ιωνία | home, /nea-kataskevi |
| Renovation | ανακαίνιση κατοικίας Αθήνα, ανακαίνιση διαμερίσματος κόστος | /anakainisi |
| Permits | οικοδομική άδεια, τακτοποίηση αυθαίρετων, ηλεκτρονική ταυτότητα ακινήτου | blog + services |
| Local | μηχανικοί Νέα Ιωνία, κατασκευή σπιτιού Νέα Φιλαδέλφεια | GBP + home |
| Project long-tail | Hills Villa Σκορπονέρια, πενταώροφο κτήριο Νέα Χαλκηδόνα | /work/* |

---

## Execution order & effort

1. **Phase 1** — code fixes + GSC setup (½ day) → immediate
2. **Phase 3** — Google Business Profile + NAP fix (½ day) → highest ROI, can run same day
3. **Phase 2** — JSON-LD (1 day)
4. **Phase 4.1** — service subpages (1–2 days writing)
5. **Phase 4.2/4.3** — case studies + blog (ongoing, content-dependent)
6. **Phase 5** — perf polish (½ day, anytime)

Measure after 4–6 weeks in Search Console: impressions/clicks per query, then iterate on content for whatever gains impressions but not clicks (title/description tuning).
