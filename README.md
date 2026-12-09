# SVAVASS home page (Next.js)

Next.js (App Router) build of the "Home page, Option 3" design.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Structure

- `app/layout.js` – HTML shell and page metadata (title, description)
- `app/page.js` – the home route
- `app/globals.css` – fonts, layout helpers (`.wrap`, `.g`), hover states, animations, and the responsive layer at the end of the file (breakpoints at 1180, 900, 640 and 400px; no maximum page width, type scales up from 1600px)
- `components/HomePage.jsx` – client component holding all page state and interaction logic (hero slideshow, estate map, counters, gardens carousel, gallery filter, text-size switch)
- `components/sections/` – one file per page section, in page order: TopBar, Header, Hero, ProjectInfo, Estate, DayAtSvavass, Care, Residences, Homes, Pricing, Clubhouse, Amenities, Gardens, Location, Gallery, About, Visit, WhySvavass, Rera, Questions, Contact, Footer
- `lib/sx.js` – converts the CSS strings built by the page logic into React style objects
- `public/assets/` – images; `public/fonts/` – Gohdtail and Grift web fonts

## Still to do

- The enquiry form in `components/sections/Contact.jsx` has no submit handler or backend yet.
- Several values are placeholders carried over from the design (home areas and pricing rows shown as `[TBC]`, and the location map).
- Images are served as supplied; see the image size guide for recommended sizes.
