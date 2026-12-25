# Design QA

## Scope

Jan Barber Club demo built from the VS/Goods structural and motion direction, with original content and a separate barber-club art direction.

## Checks

- [x] Desktop layout uses full-screen hero, horizontal works rail, split location feature, service disclosure list, team marquee and contact footer.
- [x] Responsive rules cover 320px+, 640px, 900px and large desktop layouts.
- [x] Mobile (320–412px) uses a portrait hero crop, 44px nav targets, a vertical works stack and no page-level horizontal overflow; desktop keeps the intentional works rail.
- [x] Primary CTA links to the confirmed Telegram bot; phone and Yandex Maps links use the confirmed business data.
- [x] Menu opens/closes from the nav, closes on Escape and contains reachable anchors.
- [x] Booking dialog opens from all booking buttons and closes from close button, backdrop and Escape.
- [x] Service direction filter toggles cards and updates `aria-pressed`.
- [x] Native `details` elements provide a no-JavaScript service disclosure fallback.
- [x] `:focus-visible` states are visible and interactive targets meet the 44px minimum where practical.
- [x] Entrance motion is one-shot via GSAP + IntersectionObserver and has a `prefers-reduced-motion` fallback.
- [x] GSAP animates hero entrance, floating title treatment, menu open/close, smooth anchor scroll, back-to-top, filters, service disclosures and marquee loops.
- [x] Hero title floating starts after the entrance timeline and keeps a measured gap from the lede and CTA at 390, 768 and 1440px.
- [x] Section headings and service rows have independent text-level reveals; the reading-progress line updates on scroll.
- [x] Marquee loops pause offscreen and when the document is hidden to avoid wasting motion budget.
- [x] Motion uses transform, opacity and filter; no autoplay sound or continuous scroll hijacking.
- [x] Placeholder images carry visible labels and are documented for replacement.
- [x] No fabricated prices, reviews, team names or opening hours.
- [x] Browser console review found no page-runtime errors at 320, 360, 390, 412, 768 and 1440px test viewports.
- [x] Mobile regression test covers menu overlay, anchor close, work filters, booking dialog and service disclosures.

## Final result: passed

Remaining follow-up: replace the three explicitly labelled visual concepts with approved Jan Barber Club photos and confirm the exact service list, prices, hours and team names with the business.
