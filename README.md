# The Clear Intro

The existing KNOWN personal branding workshop, migrated to Next.js with its original copy, responsive layout, media, and scroll behavior.

## Run locally

Requires Node.js 20 or newer.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. The root route shows the workshop.

```sh
npm run typecheck
npm run build
npm start
```

## Project layout

- `src/app/` contains the App Router page and the site's stylesheet.
- `src/components/all-components/` contains the editable sections. Add future components at the top of the export catalog in `index.ts`. The page assembles sections in the published site order.
- `src/components/ui/` contains the Button, Badge, and Card primitives. The shadcn configuration is in `components.json`.
- `src/lib/utils.ts` provides the shared `cn()` helper. `src/lib/workshop-interactions.js` initializes the existing scroll and form behavior on the client and uses Framer Motion for the overview counters.
- `src/assets/` contains the site's images, videos, icons, and local Instrument Sans font. JSX imports its media. CSS backgrounds use relative URLs. Keep the default Next.js webpack build for local MP4 imports.
- The registration form retains the original preview-only behavior. It does not send user details, reserve a seat, or accept payment.

The ZIP includes the dependency lockfile. Generated output and installed dependencies are excluded.
