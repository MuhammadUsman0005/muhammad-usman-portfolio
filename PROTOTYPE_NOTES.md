# Portfolio prototype — handoff notes

## Placeholder inventory

All placeholders are visibly tagged **DUMMY** while `SHOW_PLACEHOLDER_BADGES` in `src/config.ts` is enabled. Turning it off hides every badge, not the content.

- **Contact:** `your-email@example.com`; replace with the owner's actual email. The form is a validation-only prototype: it does not send or store messages.
- **GPA Pro:** the repository link is missing; it is not replaced by a made-up URL.
- **Project images:** four authored SVG concept illustrations for Student Dropout Prediction System, GPA Pro, Stock Market Analyzer, and NumPy Image Processor. These are not real application screenshots.
- **About portrait:** replaceable SVG portrait slot; no real portrait has been supplied.
- **Case studies, for each of the four projects:** problem statement, two objectives, solution narrative, and implementation narrative are draft text requiring owner verification.
- **Architecture:** one shared SVG diagram placeholder referenced by all four case studies; replace with verified diagrams for each project.
- **Screenshot galleries:** one placeholder illustration per project; replace with actual screenshots.
- **Results:** none are supplied or invented. Each case study displays “Results will be added after verification.”
- **Toolbox:** C++, SQL (in both relevant groups), Pandas, computer vision basics, relational modelling, Git, VS Code, and Jupyter are unverified. Their “learning” markers also require verification. Python, scikit-learn, NumPy, Matplotlib, and GitHub are supported by the supplied facts.
- **Journey:** three dummy learning milestones — Foundations in Python, Exploring data analysis, From models to applications — plus their explanatory text and undated milestone labels. Replace with verified entries and dates.
- **How I work:** all three principles and their descriptions are drafts, not verified claims about the owner.
- **Optional interests:** the technical-reading/open-source interest is dummy and can be removed entirely.
- **Resume:** the sheet is a placeholder layout, not a final resume; its profile, education, and projects reuse verified data. Add the real PDF and enable the download action later.

## Deviations and reasons

- **Routing:** uses the installed TanStack Start router rather than react-router-dom. The Lovable project requires this routing architecture. All requested public URLs are preserved, including `/projects/:slug`; `src/routes` holds thin routing adapters, and portable presentational page views live in `src/components/portfolio` rather than `src/pages`.
- **Typography:** uses fixed 48px desktop / 32px mobile hero sizes and zero letter spacing instead of viewport-based `clamp()` and tight tracking, following the host platform's typography constraints. Inter and JetBrains Mono and the intended hierarchy are retained.
- **Color syntax:** supplied colors are represented as OKLCH semantic tokens, as required by the host. No gradients or dark-theme toggle were added.
- **Loading:** a short pending view is available, but data is local and renders immediately. No artificial delay, backend, analytics, or persistence has been introduced.
- **Assets:** authored placeholder sources are retained under `src/assets/placeholders`; served copies live in `public/images`. Change one image path in the relevant data entry to replace an asset.
- **Contact action:** labeled “Check message” rather than implying delivery. Valid input produces an explicit confirmation that nothing was sent or saved.
- **Results:** the requested verification note is rendered instead of a result-bearing block because no verified results exist.
- **Reference sites:** the design follows the principles in the supplied brief; no reference-site layouts or assets were imported.

## Verification

- Eleven focused tests cover routing, verified owner and project facts, dummy flags, category filters, verified-results gating, and contact validation.
- Browser checks cover 320, 375, 768, 1024, and 1440px home layouts with no horizontal overflow; mobile menu opening and Escape closing; all project categories; case-study navigation; invalid and valid contact form submissions; About, Resume, case-study, and custom 404 views.
- PDF download remains disabled with “Add resume file” as its tooltip; printing uses an A4-friendly stylesheet.
- No backend, authentication, database, real email delivery, or publication is included.