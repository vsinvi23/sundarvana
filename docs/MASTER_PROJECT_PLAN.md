# Sundarvana — Master Project Plan

Status: Phase 1 (audit) complete at lead level. Specialist audits (UX, content, healthcare, SEO, patient journey) are scheduled next; see §6.
Branch audited: `update-logo-email-domain` at commit `889abaf` (working tree clean).
Written for: the project lead and the agent team who will execute phases 2–9.

---

## 1. Audit summary

### 1.1 What exists and works
- **Stack:** Next.js 14.2.18, App Router, TypeScript, Tailwind 3, static export (`output: "export"`, `trailingSlash`, `images.unoptimized`), `basePath` driven by env. Consistent with the constraints.
- **Type check:** `npm run typecheck` passes with no errors (run during this audit).
- **Content architecture:** pages call async accessors in `lib/data/index.ts`; content lives in `lib/data/*.ts`; types in `types/index.ts`. This is a good seam for a later CMS and should be kept.
- **Routes present:** `/`, `/about`, `/book`, `/contact`, `/faq`, `/privacy-policy`, `/terms`, `/treatments`, `/treatments/[slug]` (15 slugs), `/conditions`, `/conditions/[slug]` (9 slugs), `/not-found`. These URLs must not break.
- **Treatment depth:** all 15 treatments have matching entries in `treatment-details.ts` (principle, preparation, benefits, safety, etc.). Safety arrays already exist and include some contraindications (e.g. Virechana, Basti).
- **Conditions:** 9 condition entries with `concerns`, `approach`, `related` and per-condition `disclaimer`. Copy explicitly says "not claims of cure".
- **SEO base:** `buildMetadata()` with canonical/OG/Twitter; `localBusinessJsonLd()` (MedicalBusiness); `breadcrumbJsonLd()`; `sitemap.ts` and `robots.ts` are force-static.
- **Accessibility base:** skip link in layout; alt text on most images; treatment card images labelled "Illustrative image".
- **Safety copy:** `clinic.disclaimer`, `clinic.safeCare`, and FAQ answers avoid cure/guarantee claims. "Can Ayurveda guarantee results?" is answered "No".
- **Git hygiene:** `out/`, `.next/`, `node_modules/` are gitignored; no build output is tracked.

### 1.2 Problems found

| # | Area | Finding | Severity |
|---|------|---------|----------|
| P1 | Business data | `clinic.phone` (`+91 98765 43210`) and WhatsApp number `919876543210` are placeholder-pattern numbers. All WhatsApp CTAs and the booking form send to this number. | **Launch blocker** |
| P2 | Business data | `clinic.address` = "Address to be confirmed"; `clinic.hours` = "Timings to be confirmed". Rendered publicly. | **Launch blocker** |
| P3 | Config | Canonical host conflict: `clinic.siteUrl` defaults to `https://sundarvana.org` (apex), but `.env.example` sets `https://www.sundarvana.org`. Canonicals, sitemap and OG URLs depend on this. | High (SEO) — needs decision |
| P4 | Docs | README is stale: references `.github/workflows/deploy-sundarvana-pages.yml` (does not exist), a `prakriti` branch, a `sundarvana/` subfolder, `components/doctors/`, `components/sections/`, `components/articles/`, and `getDoctors`. None of these exist in the repo. | Medium |
| P5 | Imagery | `public/images/doctor-a.svg` and `doctor-b.svg` exist (illustrated doctors). Given the "no doctor profiles" requirement, these must be reviewed and probably removed or replaced with non-person imagery. Sources are illustrations, not photos. | High (trust) — needs decision |
| P6 | Content governance | No content-status field exists in the data model (Educational draft / Source verified / Clinical review required / Approved for publication). Content cannot yet be labelled. | High |
| P7 | Medical claims | Condition copy lists items such as "Type 2 diabetes (supportive lifestyle care)", "High blood pressure (supportive care)", "Fatty liver…". Infertility and women's health copy is extensive. These need healthcare review before publication (see §4). | High (YMYL) |
| P8 | Medical claims | Treatment `details` include traditional-framing sentences ("believed to pacify vata", "Commonly described as relaxing"). Acceptable as traditional framing, but each needs source/reviewer confirmation. | Medium |
| P9 | Content gaps | No testimonials, no awards, no doctor profiles exist in code (good). Nothing to add here; the README's "sample testimonials" note is out of date. | Info |
| P10 | Navigation | Header and footer exist; no evidence yet of an audited information architecture, breadcrumbs are present on inner pages. Needs UX audit. | Unknown |
| P11 | Booking | Booking form opens WhatsApp with prefilled text, or posts to `NEXT_PUBLIC_FORM_ENDPOINT` if set. Validation is in `lib/validation.ts` (zod). Not yet tested end-to-end. | Needs QA |
| P12 | Tests | No test runner, no e2e tests, no lint script beyond `next lint`. | Medium |
| P13 | Build | `npm run build` was **not** run during this audit. Only typecheck was run. Build and static export output must be verified in Phase 9 and before any merge. | Gap in audit |
| P14 | Not verified | Metadata on each page (whether every route calls `buildMetadata`), tailwind colour tokens, `globals.css`, the `Header` mobile menu, and `treatment-details` text were not read line by line. Delegated to specialist audits. | Gap in audit |

### 1.3 What was deliberately not done
- No code, content or config was changed. This phase only adds `docs/MASTER_PROJECT_PLAN.md`.
- No doctor names, qualifications, fees, testimonials or outcome figures were introduced.
- No clinical facts were added.

---

## 2. Decisions needed from the business (non-blocking for build)

These do not stop implementation. Each has a safe default that the team will use until answered.

| ID | Decision | Default until answered |
|----|----------|------------------------|
| D1 | Confirmed public phone number and WhatsApp number | Keep current placeholder values, mark clearly in the code as `TODO(confirm)` and in QA report |
| D2 | Clinic address and opening hours | Show "Address to be confirmed" with no map embed; hide hours block if still unconfirmed |
| D3 | Canonical host | **Resolved: `https://sundarvana.org` (apex, final).** `.env.example` updated to match. |
| D4 | Keep or remove `doctor-a/b.svg` illustrations | Remove from homepage/about use; do not add any new person-based imagery |
| D5 | Booking: WhatsApp-only, or a form endpoint? | Keep WhatsApp prefill (current behaviour) |
| D6 | Real clinic photography | Use existing illustrations; photos are a later task |
| D7 | Named clinicians (for future trust section) | Not required. No doctor information will be added |

---

## 3. Target experience (what "done" means)

- **Premium, authentic, calm.** Typography and palette from the brand direction (forest/deep green, sage, ivory, sand, muted gold, charcoal) applied consistently.
- **Three clear entry points** on the homepage: *Therapy*, *Health concern*, *Learn first*.
- **Treatment pages** that explain: what it is (plain-English Sanskrit term), principle, who it may suit, who should avoid it, preparation, what to expect, aftercare, and a clear "book a consultation" action.
- **Condition pages** that explain: the concern, how a consultation may help, when to see a specialist first, and related treatments.
- **Educational articles and FAQ** using reusable components.
- **Every healthcare page** shows its review status and the medical disclaimer.
- **Mobile-first**, no horizontal scroll at 360px, 16px gutters, tap targets ≥44px.
- **Static export preserved**, all existing URLs preserved, WhatsApp flow preserved.

---

## 4. Healthcare guardrails (apply to every content task)

1. Never state that a therapy or Ayurvedic medicine cures, reverses, detoxifies or guarantees a result.
2. Traditional aims are described as "traditionally used for" / "believed to" / "commonly described as" — and labelled as traditional framing, not clinical evidence.
3. Every Panchakarma procedure states that it is offered only after in-person assessment and is not suitable for everyone.
4. Serious or high-risk conditions (cancer, kidney disease, cardiovascular disease, diabetes management, neurological conditions, pregnancy, fertility investigations) must say the patient continues specialist care and must not stop prescribed medicines.
5. Each content item carries a status: `Educational draft` · `Source verified` · `Clinical review required` · `Approved for publication`. Default for new or changed copy: `Clinical review required`.
6. Content is never presented as formally medically approved.
7. Named sources are added to `docs/medical/REFERENCE_LIST.md` with the claim they support.
8. Priority review order (from the brief): Vamana, Virechana, Basti, Nasya, Raktamokshana, fertility, diabetes, cardiovascular, kidney disease, cancer, neurological.

---

## 5. Agent roster, ownership and phase mapping

Only the lead orchestrator edits `app/`, `components/`, `lib/`, `types/` during integration. Agents write only to their own `docs/` area until a phase hands implementation to the frontend agent.

| Agent | Owns (writes) | Phase 1 output | Later phases |
|-------|---------------|----------------|--------------|
| 1 UX/UI & Brand | `docs/design/*` | Audit (pending specialist run) | Design system, page templates; reviews Phase 3 |
| 2 Ayurveda Content | `docs/content/*`, content drafts in `lib/data/*` *proposals only* | Audit (pending) | Content drafts per phase |
| 3 Healthcare Reviewer | `docs/medical/*` | Safety pass (pending) | Reviews every content batch; gates publication |
| 4 Next.js Frontend | `app/`, `components/`, `lib/`, `types/`, `tailwind.config.ts` | No changes in Phase 1 | Implements phases 2–8 |
| 5 SEO | `docs/seo/*`, metadata recommendations | Audit (pending) | Titles, schema, sitemap, internal links |
| 6 QA & Accessibility | `docs/qa/*` | Tech audit (typecheck done; build pending) | Tests each phase |
| 7 Patient Experience | `docs/experience/*` | Journey audit (pending) | Reviews homepage, treatments, enquiry flow |
| Lead | `docs/MASTER_PROJECT_PLAN.md`, final integration, `git` | This document | Approves foundation; integrates; Phase 9 |

**Conflict rule:** when two agents disagree, the lead resolves it in `docs/MASTER_PROJECT_PLAN.md §8` before any implementation starts. Healthcare safety outranks design and SEO wording.

---

## 6. Phase plan

### Phase 1 — Parallel audit (status: lead audit done; specialist audits pending)
- [x] Repository and technical audit (this document)
- [x] Typecheck passes
- [ ] Specialist audit: UX/UI (`docs/design/DESIGN_AUDIT.md`)
- [ ] Specialist audit: Ayurveda content (`docs/content/CONTENT_STRATEGY.md`)
- [ ] Specialist audit: healthcare safety (`docs/medical/CONTENT_SAFETY_REVIEW.md`)
- [ ] Specialist audit: SEO (`docs/seo/SEO_AUDIT.md`)
- [ ] Specialist audit: patient journey (`docs/experience/USER_JOURNEY.md`)
- [ ] Specialist audit: QA baseline incl. `npm run build` (`docs/qa/QA_REPORT.md`)

### Phase 2 — Design and content foundation
- Agree palette tokens, typography scale, spacing, components (`DESIGN_SYSTEM.md`)
- Navigation and page templates (`PAGE_LAYOUTS.md`)
- Content architecture: treatment/condition/article/FAQ schema with status field (`types/index.ts` proposal)
- SEO structure: slugs, titles, canonical host (resolve D3)
- Lead approves before Phase 3

### Phase 3 — Homepage
- Frontend implements; UX reviews; Patient Experience reviews journey; QA tests
- Gate: no open high-severity issues

### Phase 4 — Treatments and Panchakarma
- Content drafts → Healthcare review → Frontend integration (only approved items published; others marked) → SEO metadata/linking → QA all 15 routes

### Phase 5 — Condition pages
- Same process as Phase 4 for 9 condition slugs; YMYL review first

### Phase 6 — Educational articles and FAQ
- Reusable article and FAQ components; article plan in `docs/content/ARTICLE_PLAN.md`

### Phase 7 — Contact and enquiry
- Improve WhatsApp and booking flow; preserve WhatsApp prefill; confirm D1, D2, D5

### Phase 8 — SEO, performance, accessibility
- Metadata on every route, JSON-LD, sitemap check (`lastmod` optional), image alt review, Lighthouse-style checks

### Phase 9 — Final review
- Lead reviews all deliverables
- `npm run typecheck`
- `npm run build` (static export into `out/`)
- Any existing tests (none currently defined)
- Resolve errors; list open items

---

## 7. Immediate next actions (no blockers)

1. Run `npm run build` to establish the baseline (QA agent). Record result in `docs/qa/QA_REPORT.md`.
2. Run the five specialist audits in parallel (UX, content, healthcare, SEO, journey) — read-only, writing only to their own `docs/` folders.
3. Fix README drift (P4) — documentation only, lead.
4. Align `.env.example` with canonical host decision D3 once confirmed; until then, flag it.

Nothing in §7 requires business input.

---

## 8. Conflict log

| # | Topic | Positions | Resolution |
|---|-------|-----------|------------|
| — | None yet | — | — |

---

## 9. Items awaiting business input

See §2 (D1–D7). Launch cannot proceed until D1 and D2 are confirmed; D3 must be decided before SEO work is finalised.
