# Project memory

## Product intent & audience

- Marketing/lead-gen agency portfolio site showcasing Meta Ads case studies for Indian real estate clients.
- Audience: prospective real estate developers/brokers evaluating performance marketing services.
- Indian context: ₹ currency, Noida-region projects, Meta Ads Manager "Verified" trust signal.

## Brand personality & voice

- Performance/proof-led: emphasizes verifiable ad-spend results and lead volumes.
- Concise, stat-forward copy with a "Verified in Meta Ads Manager" badge on case studies.

## Visual design & UX direction

- **Case Studies section**: cards for projects, each with a poster image, title, stat rows, and a "Verified in Meta Ads Manager" badge.
- **Case study image rules**: PNGs with rounded transparent corners; `object-fit: contain`; preserve aspect ratio; no cropping, no added border, no background behind the image. Cards share a fixed width; height adjusts to each image's natural aspect ratio (poster sizes differ, e.g. 1600×1545 and 1600×1266).
- **Lightbox**: "Tap to enlarge" fullscreen viewer reuses the same image paths as the card posters.
- **Hero stats row**: four stats, static layout. Stat 2 = "Total Buyer Leads Generated" (currently `27,000+`).
- **Case study stat rows**: labeled rows for Ad Spend, Form Leads, Cost/Lead. EON card currently omits Cost/Enquiry. Use `~₹` prefix for approximated cost-per-lead.
- **Responsive**: must stay responsive on mobile; do not change card layout when swapping images/stats.

## Decisions, constraints & rationale

- Framework: Vite + React. Production build (`vite build`) is used to validate changes and must pass.
- Scope discipline: image swaps and stat edits only; never alter layout, text, badges, colors, spacing, or other sections.
- New asset files live in the project's images/assets folder; old poster images are removed from code.
- Hero "Total Buyer Leads Generated" moved from `16,700+` to `27,000+` to align with updated case-study lead totals.
- Case study 1 (OM Enclave 5, Gated Plotting Project): Ad Spend ₹66.29L, Form Leads 27,354, Cost/Lead ~₹242.
- Case study 2 (EON — Eye of Noida, Commercial Project): Ad Spend ₹1.57L, Form Leads 97; Cost/Enquiry stat removed.

## Open questions & assumptions

- Exact images/assets folder path assumed consistent with existing project conventions; confirm if adding new asset directories.
- Whether additional case studies beyond OM Enclave 5 and EON exist; edits so far only touch these two.
- Lightbox is assumed to reference the same image source as the card poster; verify if it ever duplicates hardcoded paths.
- `.bolt/prompt` currently empty; no external global instructions to honor beyond inferred project conventions here.