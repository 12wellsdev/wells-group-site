# The Wells Group — Production Site (Revision C)

Dark technical "engineering dossier" design, grounded copy. The Wells Group
is a web & business systems studio: premium custom websites, redesigns, lead
capture, client intake, and practical automation for local and service
businesses.

## Design direction

- **Surfaces** — warm graphite (`#131512`), one bone-paper section (`#e7e4da`)
  for the capabilities index, international orange (`#ff4f00`) as the only
  signal color. Film grain, ambient light pools, exposed column guides.
- **Typography** — Archivo variable width axis (expanded caps display,
  condensed numerals) + IBM Plex Mono for metadata. No serif.
- **Density** — section codes (WG—01…06), figure labels, live HUD (clock,
  scroll %, section readout), measured rules, technical diagram language.
- **3D** — instrument array hero (instanced tick rings, orbit paths,
  satellites, particle core), echoed as a 2D drafted SVG in the Method
  section. Lazy-loaded as its own chunk.

## Pages / routes

| Route | Purpose |
|---|---|
| `/` | Homepage: Position, Capabilities, Method, Standards, Disposition, Contact |
| `/request-briefing` | Public inquiry form → Formspree `mqeoykrr` |
| `/client-intake` | Internal sales-rep intake form → Formspree `mojznddz`. Not in nav; linked discreetly from footer; `noindex, nofollow`. |

Contact email everywhere: `support@thewellsgroupri.com`.

## Stack

- Vite + React 18, react-router-dom 7
- React Three Fiber + Drei (hero scene)
- Framer Motion (reveals, scroll-linked camera, HUD)
- Forms post to Formspree via fetch (JSON accept), with success/error states

## Run

```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # production build to dist/
```

Note for deployment: routes are client-side — configure the host to serve
`index.html` for unknown paths (SPA fallback) so `/request-briefing` and
`/client-intake` work on direct load.
