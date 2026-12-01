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

Other files: `assets/site.css`, `assets/site.js`, `llms.txt`, `robots.txt`, `sitemap.xml`. Every page has a canonical link plus `hreflang` for `en` and `x-default`.

## Design

- Colour: NCCU Visual Identity Guidelines, Version 4 (August 2025) only: `#23417D`, `#FFFFFF`, `#D0CAC2`, `#BE3C32`, `#000000`. Darker navies and light beige tints are derived from the main colour and beige-gray.
- Wordmark: typographic "NCCU / National Chengchi University". No crest is drawn; a box labelled "Official crest — to be supplied" is reserved in the footer and on About.
- Photos: every photo slot references a file in `assets/photos/` (see the table below) with `object-fit: cover`, descriptive `alt` text, a navy overlay where text sits on top, and a corner credit. The files are **not** in this ZIP: copy them in. Until a file is present, the script hides the broken image and a CI-coloured gradient shows instead.
- Alumni cards use initials monograms, no photographs.
- The line chart on `life/global-nccu.html` is inline SVG with a data table beneath it.
- The quote slot on program pages is labelled "Placeholder quote — pending interview".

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

## Every [TO VERIFY] item in the build

Programs
1. ICI: formal English program name (ICI vs ICIGS vs Bachelor of Arts in Global Studies). `programs/ici.html`
2. ICI: language of instruction. Prospectus marks it fully English-taught; the college FAQ (2025-12-26) says Chinese-English dual track. `programs/ici.html`, `faq.html`
3. ICI: graduation credits (128 appears on a curriculum map but was not confirmed, so no number is shown). `programs/ici.html`
4. ICI: annual intake of 10 domestic and 40 international students in the college FAQ, versus a Round 1 quota of 30. `programs/ici.html`
5. IMBA: "104 exchange partners in 36 countries" on the admissions site looks dated. `programs/imba.html`
6. IMPIS: track names (ICD / ISM in the intro PDF versus other labels on the admissions site). `programs/impis.html`
7. IMPIS: whether it opens in 2027 Round 2. `programs/impis.html`, `faq.html`, `programs/index.html`
8. IMPIS: 2027 English requirement (2022 page scores are not shown as the standard). `programs/impis.html`, `apply.html`, `programs/index.html`
9. IMPIS: AY 115 tuition (not listed separately in the sources reviewed). `programs/impis.html`, `costs.html`, `programs/index.html`
10. IMPIS: "about 20 international students a year" from a 2022 page. `programs/impis.html`
11. IMES: tuition rate (assumed College of Social Sciences graduate rate). `costs.html`, `programs/index.html`
12. IMES: track names (2023 regulations used; pending program confirmation). `programs/index.html`
13. IDAS: tuition rate (assumed College of Social Sciences graduate rate). `programs/asia-pacific.html`, `costs.html`, `programs/index.html`
14. GCIT: whether the 24-credit minimum for AY 112 entrants applies to later entrants. `programs/index.html`
15. TIGP-SNHCC: 2027 fall application cycle dates. `programs/index.html`, `apply.html`
16. IACS: current English-score requirements. `programs/index.html`
17. Global Banking and Finance master's: language and entry path. `programs/index.html`
18. International Undergraduate Program in Business Administration: whether it still admits. `programs/index.html`
19. English-taught credit programs (ETP): current complete list. `programs/index.html`

Admissions, costs, life, about
20. Application fee amount. `apply.html`
21. Round 2 program list (no Round 2 prospectus on the research date). `apply.html`
22. Exchange-student headcount (official sources differ, so none is shown). `apply.html`
23. NCCU scholarship amounts and quotas for the year. `costs.html`
24. Number of colleges. `about.html`
25. International degree, exchange and language-center student totals. `about.html`

Life at NCCU (added in v3)
26. Reconciliation of undated overview figures (3000+ international students annually; 14%; 1,000+ / 800+) with dated OIC counts. `life/global-nccu.html`
27. Year-by-year series for overseas Chinese, Mainland China and language-center students (not found). `life/global-nccu.html`
28. A single official figure giving exact partner-university and country counts together. `life/global-nccu.html`
29. Founding years of IMES, GCIT and TIGP-SNHCC. `life/global-nccu.html`
30. IMAS 2003 origin wording, to confirm on the program site. `life/global-nccu.html`
31. Official count of international or cultural clubs only. `life/campus-life.html`
32. Whether free Mandarin modules for exchange students are still offered. `life/campus-life.html`
33. Official travel time to Taipei Main Station and YouBike stations beside campus. `life/living-in-taipei.html`
34. Name and address of the vegetarian buffet outside campus; addresses of the three student-recommended vegetarian restaurants. `life/living-in-taipei.html`
35. Eligibility of international students on the Taipei City volunteer platform. `life/living-in-taipei.html`
36. Whether the two-course service-learning requirement applies to international students on English-taught programs. `life/living-in-taipei.html`
37. A 2025-2026 update of Jeffry Oktavianus's title. `life/alumni.html`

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
