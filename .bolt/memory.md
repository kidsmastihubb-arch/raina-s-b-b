# Project memory

## Product intent & audience

- Single-page marketing website (Vite + React) for **Raina's B & B**, a bed & breakfast in Chambaghat, Himachal Pradesh 173213.
- Target audience: travelers seeking budget-friendly, comfortable overnight stays in Himachal Pradesh; mobile-heavy traffic expected.
- Strict single-page rule: all nav items smooth-scroll to homepage sections; no extra routes or page-like components.

## Brand personality & voice

- Premium, warm, welcoming, trustworthy — "mja aaje dekh kr" feel (visually delightful, polished).
- Honest tone: no fabricated testimonials, review counts, prices, or guaranteed availability; approximate travel times labeled as reported and condition-dependent.

## Visual design & UX direction

- Palette: forest green (dark footer, navbar), warm cream, gold accents.
- Serif display headings with elegant body typography.
- Sections: full-screen hero carousel (auto-play, pause control), About, Rooms, Gallery (masonry/editorial grid with lightbox), rating band (4.6/5, 15 Google reviews), enquiry form, contact + embedded Google Map, premium footer, floating mobile call button.
- Interactions: sticky transparent navbar that solidifies on scroll, smooth scrolling, scroll-reveal (fade-in/slide-up), subtle parallax, image hover zoom, smooth card/button transitions.
- Responsive across desktop/laptop/tablet/mobile: cropped hero imagery, full-width CTAs, mobile menu, no horizontal overflow.
- Use Lucide icons; semantic HTML; descriptive image alts; accessibility-conscious.

## Decisions, constraints & rationale

- **No JSON images — hard rule**: all photos must be actual local files (PNG etc.) in `src/assets/`, imported via ES module statements and rendered directly in JSX. No `images.json`/`gallery.json`, Base64, external stock URLs, or random URLs; verified via project-wide search.
- Booking enquiry form validates required fields and date logic (no past dates, check-out after check-in), then falls back to WhatsApp with entered details to phone 07018 224032; copy must not claim confirmed reservations — enquiry only.
- Contact uses supplied embedded Google Maps iframe (responsive), `tel:` click-to-call link, and Google Maps directions link.
- Styling lives in `src/styles.css` (was missing initially; created this turn); header gets a mobile-menu state class; parallax applied to scenery section.
- Dependencies: keep minimal; avoid unnecessary packages; used Lucide for icons. bun.lock present (bun preferred); npm peer-resolution bug worked around with legacy-peer-deps flag.
- SEO: title "Raina's B & B | Bed & Breakfast in Chambaghat, Himachal Pradesh" pattern (Hotel/LocalBusiness structured data with verified info only); checked favicon link.

## Open questions & assumptions

- Prior prompt context referenced a different property (Gaurs Home Stay, Pandukeshwar/Badrinath) — actual build targets Raina's B & B per pasted live data; treat Gaurs-specific copy as superseded.
- Amenities, room details, and check-in/out timings beyond the Google rating (4.6/15 reviews) and phone/address were not supplied — verify with property before adding guarantees.
- No backend exists; WhatsApp fallback is the assumed permanent enquiry channel unless a booking backend is added later.