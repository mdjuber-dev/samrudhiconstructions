# Samrudhi Constructions website upgrade

## Public website
- Preserve and improve the current branded homepage, maintaining its working mobile navigation, seven-image hero slideshow, direct contact links, package accordions, and verified-content safeguards.
- Complete the requested homepage sequence with premium responsive sections for services, packages, company strengths, genuine projects, process, calculator, gallery, machinery, testimonials, FAQs, free site visits, contact coverage, and footer.
- Add dedicated SEO-ready pages for the ten requested services and individual project pages only when genuine company projects exist. Do not create unconfirmed city pages or claim equipment ownership.
- Keep four editable package shells and eleven expandable specification categories. Rates, materials, project details, reviews, credentials, addresses, social links, and statistics remain absent or explicitly unconfirmed until supplied.
- Add an accessible cost calculator that produces estimates only from company-confirmed rates; until rates exist, clearly explain that an estimate cannot yet be calculated and offer a quotation enquiry.
- Improve enquiry experience with validated responsive forms, clear submission states, contextual WhatsApp and call links, and mobile-safe quick contact.
- Use only original Samrudhi branding and licensed/original architectural images; use the official logo once the user supplies it.

## Persistence and administration
- Enable Lovable Cloud before implementing persistent submissions, storage, authentication, or admin operations.
- Store enquiries and manage packages/rates/specifications, genuine projects/images, testimonials, FAQs, services, and machinery content through protected admin workflows.
- Keep customer information private, validate public submissions server-side, use role checks backed by a separate administrator-role table, and do not provide fake sign-in credentials.
- Defer initial administrator provisioning until the user provides the chosen email. Do not claim database persistence until an enquiry has been verified in the live flow.

## SEO, accessibility, and performance
- Give every content page unique title, description, Open Graph and Twitter metadata; add semantic structure, descriptive image text, robots.txt, and a sitemap without thin or invented location pages.
- Preserve keyboard access, visible focus, reduced-motion support, readable contrast, lazy loading below the hero, and stable image dimensions.

## Validation
- Test desktop and mobile navigation, slideshow timing/controls, service links, package comparisons/accordions, calculator states, enquiry validation/submission, genuine-content empty states, SEO metadata, and protected admin access.
- Run relevant tests and inspect current preview diagnostics; leave any feature blocked by missing company information clearly identified.

## Technical details
- Keep TanStack Start, Tailwind v4, and public Samrudhi presentation/content modules under `src/components/samrudhi` and `src/lib`.
- Use Lovable-managed Cloud schema tooling rather than hand-editing generated database migrations. Keep private data behind authenticated, role-checked access and store administrator roles separately from user profile data.