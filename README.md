# NCCU international admissions prototype v3

Prototype — not an official NCCU site. Internal proposal.

Public GitHub Pages copy of this prototype: https://wenzhotw.github.io/nccu-intl-prototype/

This published copy is a prototype only — not an official NCCU website. HTML pages include `<meta name="robots" content="noindex">` so search engines should not index it.

Static HTML and CSS with one small vanilla JS file (mobile menu, photo fallback, and the filter on the halal and special-diet list). No framework and no build step: open `index.html` in a browser. Google Fonts is the only third-party request (Crimson Text, Noto Serif TC, Outfit, Noto Sans TC), with system serif and sans fallbacks. Program, admissions and cost facts were researched on 2026-11-12; Life at NCCU facts on 2026-11-13 (Taipei time). Placeholder domain: `nccu-intl-prototype.example`.

## Pages and JSON-LD

| File | Title | JSON-LD types |
|---|---|---|
| `index.html` | Study in English at National Chengchi University (NCCU), Taipei | CollegeOrUniversity, FAQPage, BreadcrumbList |
| `programs/index.html` | English-taught degree programs at NCCU, Taipei: all nine | ItemList, FAQPage, BreadcrumbList |
| `programs/ici.html` | Bachelor Program in Global Studies (ICI / ICIGS) at NCCU, Taipei | EducationalOccupationalProgram, FAQPage, BreadcrumbList |
| `programs/imba.html` | International MBA (IMBA) at NCCU, Taipei: English-taught MBA | EducationalOccupationalProgram, FAQPage, BreadcrumbList |
| `programs/impis.html` | International Studies master's in English (IMPIS) at NCCU, Taipei | EducationalOccupationalProgram, FAQPage, BreadcrumbList |
| `programs/asia-pacific.html` | Asia-Pacific Studies in English at NCCU: IMAS master's and IDAS PhD | EducationalOccupationalProgram, EducationalOccupationalProgram, FAQPage, BreadcrumbList |
| `programs/imics.html` | International Communication Studies master's (IMICS) at NCCU, Taipei | EducationalOccupationalProgram, FAQPage, BreadcrumbList |
| `apply.html` | How to apply to NCCU as an international student: 2027 deadlines | FAQPage, BreadcrumbList |
| `costs.html` | NCCU tuition and scholarships for international students (AY 115) | FAQPage, MonetaryGrant, BreadcrumbList |
| `faq.html` | FAQ: studying in English at NCCU, Taipei | FAQPage, BreadcrumbList |
| `about.html` | About National Chengchi University (NCCU) and this prototype | CollegeOrUniversity, FAQPage, BreadcrumbList |
| `life/index.html` | Life at NCCU for international students, Taipei | FAQPage, BreadcrumbList |
| `life/global-nccu.html` | Global NCCU: international students, partners and history | FAQPage, BreadcrumbList |
| `life/student-services.html` | International student services at NCCU: visa, insurance, housing | FAQPage, BreadcrumbList |
| `life/campus-life.html` | Campus life at NCCU: clubs, English-taught courses, Mandarin, sport | FAQPage, Course, BreadcrumbList |
| `life/living-in-taipei.html` | Living in Taipei as an NCCU student: transport, halal food, costs | FAQPage, Place, BreadcrumbList |
| `life/alumni.html` | International alumni of NCCU: published stories | FAQPage, BreadcrumbList |
| `mandarin.html` | Learn Mandarin at NCCU, Taipei: Chinese Language Center terms, fees and 2027 dates | FAQPage, Course (with offers and course instances), BreadcrumbList, WebPage |
| `international-relations.html` | Study international relations and East Asian studies in English in Taipei | FAQPage, BreadcrumbList, WebPage |
| `taiwan-studies.html` | Taiwan studies, China studies and Sinology in English at NCCU | FAQPage, BreadcrumbList, WebPage |
| `english-taught-masters.html` | English-taught master's degrees in Taiwan at NCCU (2027 entry) | FAQPage, ItemList, BreadcrumbList, WebPage |
| `why-nccu.html` | Why international students choose NCCU | FAQPage, BreadcrumbList, WebPage |

Every page also carries a WebPage node with `dateModified` 2026-12-01.

Other files: `assets/site.css`, `assets/site.js`, `llms.txt`, `robots.txt`, `sitemap.xml`. Every page has a canonical link plus `hreflang` for `en` and `x-default`.

## Design

- Colour: NCCU Visual Identity Guidelines, Version 4 (August 2025) only: `#23417D`, `#FFFFFF`, `#D0CAC2`, `#BE3C32`, `#000000`. Darker navies and light beige tints are derived from the main colour and beige-gray.
- Wordmark: typographic "NCCU / National Chengchi University". No crest is drawn; a box labelled "Official crest — to be supplied" is reserved in the footer and on About.
- Photos: every photo slot references a file in `assets/photos/` (see the table below) with `object-fit: cover`, descriptive `alt` text, a navy overlay where text sits on top, and a corner credit. The files are **not** in this ZIP: copy them in. Until a file is present, the script hides the broken image and a CI-coloured gradient shows instead.
- Alumni cards use initials monograms, no photographs.
- The line chart on `life/global-nccu.html` is inline SVG with a data table beneath it.
- Program, life and topic pages carry "people" cards: short, attributed summaries of stories published by the NCCU Office of International Cooperation (oic.nccu.edu.tw, Category 274 e-newsletter and Category 284 OIC Connect). Quotation marks are used only where the article prints the words in English; every card links to its source article. No quotes are invented.

## Photo files expected in assets/photos/

| File | Credit shown | Used on |
|---|---|---|
| `assets/photos/hero_blue_sky_building.webp` | Photo: NCCU | `index.html` hero |
| `assets/photos/hero_campus.jpg` | Photo: Yu tptw, CC BY-SA 4.0 | `life/living-in-taipei.html` photo strip |
| `assets/photos/campus_aerial.jpg` | Photo: Yu tptw, CC BY-SA 4.0 | `index.html`, `life/global-nccu.html`, `life/index.html` |
| `assets/photos/campus_gate.jpg` | Photo: Yu tptw, CC BY-SA 4.0 | `life/index.html`, `life/living-in-taipei.html` |
| `assets/photos/campus_2.jpg` | Photo: Yu tptw, CC BY-SA 4.0 | `life/index.html`, `life/living-in-taipei.html` |
| `assets/photos/campus_3.jpg` | Photo: NCCU | `life/campus-life.html` |
| `assets/photos/ici.jpg` | Photo: NCCU ICI | `index.html`, `programs/ici.html` |
| `assets/photos/imba.jpg` | Photo: NCCU IMBA | `index.html`, `programs/imba.html` |
| `assets/photos/impis.jpg` | Photo: NCCU IMPIS | `index.html`, `programs/impis.html` |
| `assets/photos/asia_pacific.jpg` | Photo: NCCU IMAS | `index.html`, `programs/asia-pacific.html` |
| `assets/photos/imics.jpg` | Photo: NCCU IMICS | `index.html`, `programs/imics.html` |
| `assets/photos/intl_students.jpg` | Photo: NCCU IMPIS | `index.html`, `life/index.html`, `life/student-services.html` |
| `assets/photos/services.jpg` | Photo: Yu tptw, CC BY-SA 4.0 | `life/student-services.html` |
| `assets/photos/campus_life.jpg` | Photo: NCCU IMICS | `life/campus-life.html` |
| `assets/photos/clubs_or_festival.jpg` | Photo: Yu tptw, CC BY-SA 4.0 | `index.html`, `life/campus-life.html`, `life/index.html` |
| `assets/photos/taipei.jpg` | Photo: Ken Marshall, CC BY 2.0 | `index.html`, `life/index.html`, `life/living-in-taipei.html` |
| `assets/photos/history.jpg` | Photo: 猫猫的日记本, CC BY-SA 3.0 | `life/global-nccu.html` |
| `assets/photos/centennial.jpg` | Photo: NCCU | `life/global-nccu.html` |

## Content pass, 2026-12-01: [TO VERIFY] items resolved

All 82 [TO VERIFY] markers were removed (0 remain). 39 were confirmed against official sources and now state the fact with its source; 43 were rewritten so that the page makes no unverified claim (including the 17 footer markers and the About-page note about markers).

Main sources added: the AY 2027/28 admission brochure and the "Available programs for Round-2 Admission" sheet (both linked from admission.nccu.edu.tw/intladmission), the IMPIS admission and chair pages, IMES about, graduation and fee pages, the ICI graduation-requirements page, the Chinese Language Center (mandarin.nccu.edu.tw) course, fee and free-class pages, the IEP Mandarin page and OIC Post 828.

At that point still unverified (most resolved in the second pass below): TIGP-SNHCC 2027 dates, GCIT credits for current entrants, IACS English-score rules, a 2027-specific IMPIS English standard (the program page is dated 2022), a single partner-university total, and a reconciled international-student headcount.

## Content pass 2, 2026-12-01: team's official data folder

Sources: the OIC statistics on partner universities and international students compiled for the centennial (October 2026, provided by the team, not published online), plus public pages found while checking them.

- Filled: partner universities 373 in 2026 (364 by 2025, matching the public June 2026 OIC table), growth by year of first agreement, first partner Sungkyunkwan University 1964 (NCCU news, 12 Nov 2024); international degree-seeking students 250 (2004) to a 717 peak (2023) to 596 (2025), with top source countries; incoming exchange 34 (2000) to a record 878 (2025, incl. 158 from Mainland China); outgoing 853 peak (2018), 654 (2025).
- Filled: TIGP 2027 applications 1 Nov 2026 to 1 Feb 2027, no fee (tigp.sinica.edu.tw); GCIT minimum 24 credits for AY 115 entrants (aca.nccu.edu.tw) and February 2022 start (course map); IACS TOEFL iBT 73 / IELTS 5.5 / TOEIC 650 (program PDF); university-wide B1 minimum, TOEFL/IELTS/TOEIC only, valid on 1 Sep 2027 (Round 1 prospectus PDF).
- Resolved: ICI IUP Mandarin conflict. IUP ended spring 2024 (OIC Post 828 and 1022); international degree students now take free credit Mandarin courses (OIC Post 1022; CLC notice, 13 Jul 2026). The ICI FAQ is outdated.
- Pages updated: index (new quick answer), why-nccu (new section), life/global-nccu, programs/index, programs/ici, programs/impis, apply, faq, mandarin, international-relations, taiwan-studies, english-taught-masters, life/campus-life, about, llms.txt.
- Not used (internal): agreement-level counts, ended or suspended agreements, per-partner ratios, anomaly notes and recommendations from the analysis deck, and the centennial narrative draft's wording.
- Confirmed by the team, 2026-12-01: IMPIS 2027 English requirement is CEFR B2 (TOEFL iBT 88 / IELTS 6.5 / TOEIC 850), and GCIT is fully English-taught. The side-by-side wording and caveats were removed.
- Still open: exchange-by-country totals differ between the two decks, so only the order of leading countries is used. Rankings remain unused.

## Content pass 3, 2026-12-01: nine-program grid and tuition on one basis

- Homepage "Degrees taught entirely in English" grid shows all nine programs on the Cashier's Office AY 115 list in a 2-3-3 layout: ICI and IMBA as large featured cards; IMPIS, Asia-Pacific Studies (one card naming IMAS and IDAS, with a link to each) and IMICS; then IMES, GCIT and TIGP-SNHCC. Responsive: featured 2 → 1 columns, rows of three 3 → 2 → 1. IMES, GCIT and TIGP-SNHCC link to their sections on programs/index. A homepage ItemList JSON-LD lists the same nine in the same order. IACS (◎, bilingual) is not one of the nine.
- Tuition: every program now shows its official AY 115 unit (per semester, per credit) plus an estimated total to graduate = base × standard semesters + credit fee × minimum credits, rounded to NT$1,000. Masters assume 4 semesters; ICI 8 semesters / 128 credits. IDAS and TIGP-SNHCC have no published standard length, so no total is estimated. JSON-LD offers carry the unit prices and, where estimated, the total.

## Content pass 4, 2026-12-01: homepage positioning

- Homepage lead, meta and og:description, JSON-LD (CollegeOrUniversity description, knowsAbout, subOrganization; WebSite and WebPage descriptions) and llms.txt now position NCCU as Taiwan's leading university for the humanities and social sciences and a center in East Asia for Sinology, Taiwan studies and international relations. "Leading" is the site's own description; no third-party ranking is cited.
- Four proof points under the hero, each linked to an official nccu.edu.tw page: Institute of International Relations (1953, iir.nccu.edu.tw), Graduate Institute of East Asian Studies (1968, Taiwan's first for China studies, eastasia.nccu.edu.tw), Graduate Institutes of Taiwan History (2004) and Taiwanese Literature (2005) plus the Taiwan Studies Center, College of International Affairs (first full APSIA member in Greater China, 2025, nccu.edu.tw news). Centennial moved to the hero eyebrow ("Founded 1927") and the existing centennial strip.
- Opening sentences of international-relations.html and taiwan-studies.html rewritten to match, with sources.

## Notes on v3

- `life.html` is replaced by the `life/` section; all internal links now point there.
- Life pages use only facts from `student_life.md`. Two v2 items therefore changed: the Chinese Language Center founding year is shown as 1989 (official about page), where the v2 package said 1992; and student clubs are "about 210" (2026 freshman site), where v2 quoted 150+ from the exchange factsheet. The 2027-28 Mandarin term dates and the Mandarin Enhancement Course Series from v2 are not in `student_life.md` and were dropped with the old page.
- Halal restaurant names are shown in Chinese exactly as printed on the official list, each with a short English gloss of the name added for this prototype. Map links are Google Maps search URLs built from name and address.
- OIC staff names and personal email addresses in the research file are not shown; only office-level contacts are.
- Alumni nationality is shown only where the published story states it (three of six).
- Rankings from the brochure are not used anywhere, in line with the v2 rule on unapproved ranking lines.

## Notes on what could not be followed exactly

- The package gives no direct URL for the AY 116 Round 1 prospectus PDF, the MOE list or the exchange factsheet. Prospectus citations link to the official admissions portal; the other two are cited by name without a link.
- The ICI college FAQ is cited to the college home page, because the package gives no FAQ URL.
- IMPIS tuition is not in the package, so it is shown as pending and not guessed.
- "International Program in Innovation and Entrepreneurship" is not listed anywhere, as instructed.
