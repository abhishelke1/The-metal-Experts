# Asset, Content & Social Replacement Guide — THE METAL EXPERTS

All real brand logo assets supplied (`public/brand/*`) are already live across the header, footer, about page, favicons, and Open Graph previews.

Project and service slots currently display **clearly labeled architectural blueprint placeholders** (`isPlaceholder: true`) so no stock photos are ever misrepresented as completed Nashik projects.

---

## 1. Adding Real Project & Service Photographs

Prepare compressed `.webp` (and optional `.jpg` fallback) photos at roughly `1200–1600 px` width (ideally under `250 KB` per photo for fast mobile loading).

Place files at these exact paths inside `public/images/`:

| Slot Code | Target File Path | Service / Section | Recommended Size |
| :--- | :--- | :--- | :--- |
| `IMG-HERO-01` | `public/images/hero/workshop-fabrication.webp` (+ `.jpg`) | Homepage Hero & Steel Fabrication Landing | `1600 x 1100 px` |
| `IMG-SRV-01` | `public/images/services/industrial-sheds.webp` (+ `.jpg`) | Industrial Sheds | `1400 x 960 px` |
| `IMG-SRV-02` | `public/images/services/safety-doors.webp` (+ `.jpg`) | Safety Doors | `1400 x 1050 px` |
| `IMG-SRV-03` | `public/images/services/metal-stands.webp` (+ `.jpg`) | Metal Stands | `1400 x 1050 px` |
| `IMG-SRV-04` | `public/images/services/custom-gates.webp` (+ `.jpg`) | Custom Gates | `1400 x 1050 px` |
| `IMG-SRV-05` | `public/images/services/grill-windows.webp` (+ `.jpg`) | Grill Windows | `1400 x 1050 px` |
| `IMG-SRV-06` | `public/images/services/railing-works.webp` (+ `.jpg`) | All Types of Railing Works | `1400 x 1050 px` |
| `IMG-SRV-07` | `public/images/services/sliding-windows.webp` (+ `.jpg`) | Sliding Windows | `1400 x 1050 px` |
| `IMG-SRV-08` | `public/images/services/solar-panel-installation.webp` (+ `.jpg`) | Solar Panel Installation | `1400 x 1050 px` |

### Activate Photos in Code

1. Open `src/data/media.js`.
2. For each slot where you uploaded a real photograph, change `isPlaceholder: true` to `isPlaceholder: false`.
3. Open `src/data/projects.js` to add verified Nashik locality names (e.g., `Ambad MIDC, Nashik` or `Gangapur Road, Nashik`) and real project descriptions in English, Marathi, and Hindi, then set `isPhotoPending: false`.

> Tip: Do not upload unrelated stock images. Real mobile camera photos taken in good daylight work far better for local customer trust on WhatsApp and Google Search.

---

## 2. Instagram Profile & Curated Post Embeds

Instagram profile **`@the_metalexperts`** (`https://www.instagram.com/the_metalexperts/`) is already connected in the header, footer, contact page, and `LocalBusiness` JSON-LD schema (override via `VITE_INSTAGRAM_HANDLE` in `.env` if ever changed).

1. Optional — embed specific Instagram posts directly on the homepage:
   Open `src/config/site.js` and add official post URLs to `SOCIAL.curatedInstagramPosts`:
   ```js
   curatedInstagramPosts: [
     { id: 'gate-1', postUrl: 'https://www.instagram.com/p/YOUR_SHORTCODE/', serviceId: 'custom-gates' },
   ],
   ```
   This uses Instagram's official `/embed/` iframe URL without scraping or fake feeds.

---

## 3. Adding Your Exact Workshop Street Address

If you wish to display a full street / MIDC / road address alongside `Nashik, Maharashtra, India`:
1. Update `BUSINESS.workshopAddressPlaceholder` in `src/config/site.js`.
2. Update `footer.workshopNote` across `en`, `mr`, and `hi` inside `src/i18n/ui.js`.
3. Optionally add `streetAddress` and `postalCode` inside `src/utils/seo.js` and `scripts/postbuild-seo.mjs` (`PostalAddress`) once verified.
