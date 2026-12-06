Paste this into Claude Code from the heal-web folder (`claude --add-dir ..`):

---

We're doing client changes batch 3 on the HEAL site. The full spec, with all copy, is `docs/CHANGES-BATCH-3.md`. Read it end to end before touching code, then read `CLAUDE.md` and `docs/HANDOFF.md`. All CLAUDE.md rules apply.

Batch 2 (`2b080dc`) got the structure right. This batch adds depth: the Heal365 page and band, a real logo marquee, full service pages, the in-date supplies section, store link config, legal additions and SEO (metadata, JSON-LD, redirects, preview noindex). Build on batch 2. Don't redo it, and don't redesign anything the spec doesn't mention.

How to work:
1. Make a todo list from spec sections 1 to 11.
2. The copy in the spec is approved. Use it word for word. Break it into `Lines` arrays yourself (under ~45 characters per line, `mobile` arrays where needed). Don't add claims, numbers, certifications, prices or client names that aren't in the spec.
3. Do sections in this order: 1 (global), 3 (Heal365), 4 (service template, then the hub, then the three pages), 5 (disposition), 2 (logo marquee), 6 (shop), 7 (home), 8 (legal), 9 (numbering grep), 10 (SEO), 11 (verify).
4. **Checkpoint after section 4:** stop, list the new or changed routes and sections, and wait for me to look at `npm run dev`. Then carry on.
5. Never draw, trace or recreate a brand logo. Render only the SVG files in `public/brands/`; fall back to the brand name as text when a file is missing.
6. Verification is yours only through `tsc`, `eslint`, `next build`, `vitest` and SSR greps. I do all visual and browser testing.
7. When everything passes: one commit with the message in section 11, update `docs/HANDOFF.md` in the batch 2 format, and **don't push**.

The spec is final: no open questions for the client. Finish with a short report: what's done, what's still open (spec section 11), and what needs my eyes, by page.
