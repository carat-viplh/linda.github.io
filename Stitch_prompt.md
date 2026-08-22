# Stitch Prompt — Personal Website Prototype

> Paste the prompt below into Stitch to generate personal-website wireframes / high-fidelity prototypes.
> Style reference: [designprompts.dev](https://www.designprompts.dev/) → **Cyberpunk** (Dark).

---

## Prompt (copy from here)

```text
Design a multi-screen personal website prototype for Stitch. Do NOT include photographs, portraits, avatars, stock photos, or illustrative hero images. Use typography, neon UI chrome, geometric shapes, borders, and abstract light effects only.

SITE TYPE
- Personal homepage / technical portfolio
- Purpose: showcase personal AI-related technical capabilities and projects

BRAND & CONTENT FIELDS (use exactly)
- Display name: Blade Runner Linda
- Home hero headline: "I am Blade Runner Linda"
- Role / subtitle: AI Engineer · Full-stack Explorer
- Tagline: "Building AI systems and interactive experiences at the edge of fiction and code."
- Location: China
- Nav items: Home · Projects · About · Contact
- Socials: GitHub · Email
- Email: hello@example.com
- Contact note: "Open to collaboration, learning chats, or a quick hello."

Projects (cards, text-only):
1) Mario Platformer — React + FastAPI + SQLite 2D side-scroller with save/continue — tags: React, FastAPI, SQLite — status: Completed
2) Personal Website — Vite + React portfolio scaffold with pages / components / data layers — tags: React, Vite, Router — status: In Progress

Skills (chips/tags):
- JavaScript / React
- HTML / CSS
- Python / FastAPI
- Git / GitHub
- AI tooling / LLM apps

Experience:
- Self-taught Engineering · Personal Projects · 2024 — Present
  Summary: Building end-to-end projects across frontend and fullstack, iterating a living tech portfolio.

STYLE DIRECTION (Designprompts.dev · Cyberpunk · Dark)
Match the Cyberpunk aesthetic from https://www.designprompts.dev/ — dark mode, high-tech, neon, cinematic.
- Mood: Blade Runner / cyberpunk film opening sequence for the Home page
- Background: deep black or dark blue-black (#05060A–#0A0F1A)
- Accents: neon cyan, magenta/purple, electric blue with outer glow / bloom on CTAs and borders
- Text: light neon-white; primary titles may use subtle glitch / chromatic-aberration treatment (UI text effect only, not photos)
- Surfaces: holographic glass panels, neon glowing borders, layered HUD frames
- Effects language: neon light streaks, glitch art accents, futuristic tech HUD, soft scanlines (subtle)
- Avoid: purple-on-white SaaS gradients, cream editorial layouts, generic dashboard cards, soft pastel UI

SCREEN SET (generate these screens)
1) Home — cinematic opening
   - Top nav (position: sticky top, translucent dark bar with neon underline on active item)
   - Oversized hero headline: "I am Blade Runner Linda"
   - Short role + tagline under the headline
   - Two CTAs: "View Projects" (primary neon) · "Contact" (ghost neon outline)
   - Optional thin status strip / HUD meta (e.g. SYSTEM ONLINE · PORTFOLIO v0.1) — text only
   - No character art, no face, no city photo — only abstract neon geometry / grid / light

2) Projects
   - Page title + short lead
   - 2 project cards in a clean grid; each card shows title, description, tags, status
   - Cards: dark translucent panels + neon border glow on hover state (show default + hover if possible)

3) About
   - Intro paragraph using name + role
   - Skills as neon chip/tag row
   - Experience block (role · org · period · summary)

4) Contact
   - Contact note + email as text link
   - Social links as text / outlined buttons
   - Simple form fields (Name, Email, Message) + Submit button — no captcha imagery

NAVIGATION & MOTION (annotate in prototype notes / frames)
- Nav position: top sticky
- Transition: neon wipe / glow fade between pages
- Scroll: elements fade-in + soft glow on enter viewport
- Hover: buttons get neon halo + slight glitch jitter
- Cursor: simple cyberpunk glow ring (note only; optional)
- Initial load: holographic cyberpunk loading frame (text + neon ring / progress bar — no illustrations)

LAYOUT RULES
- Desktop-first (1440px artboard), also provide mobile variants if Stitch supports multiple sizes
- Clear hierarchy: brand/name strongest on Home; one headline, one supporting line, one CTA group in the first viewport
- Plenty of negative space; avoid dense dashboard clutter
- No images of people, avatars, icons-as-photos, or decorative photo blocks
- Prefer text labels over icon illustrations; if icons are needed, use minimal line/neon glyphs only

OUTPUT
- High-fidelity UI prototype screens for Home, Projects, About, Contact
- Consistent Cyberpunk dark design system (colors, type, radius, glow)
- Component notes: Navbar, Footer, ProjectCard, SkillChip, ContactForm, Primary/Ghost buttons
```

---

## Notes for iteration

| Field | Source |
|-------|--------|
| Hero headline | Mind map: *I am Blade Runner Linda* |
| Site purpose | AI tech capability + personal portfolio |
| Visual system | Mind map Cyberpunk + [designprompts.dev Cyberpunk](https://www.designprompts.dev/) |
| Projects / skills / contact | `Personal_Website/src/data/*` |
| Hard constraint | No photos / avatars / portrait imagery |
