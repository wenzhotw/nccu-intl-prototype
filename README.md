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
| `assets/photos/hero_campus.jpg` | Photo: Yu tptw, CC BY-SA 4.0 | `index.html`, `life/living-in-taipei.html` |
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

Still unverified, so not stated: TIGP-SNHCC 2027 dates, GCIT credits for current entrants, IACS English-score rules, a 2027-specific IMPIS English standard (the program page is dated 2022), a single partner-university total, and a reconciled international-student headcount.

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
