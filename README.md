# Mikems Hair Website

Premium one-page website for **Mikems Hair**, a hair extensions supplier at Maris Junction, 273 Ikenegbu Layout, Owerri 460112, Imo State, Nigeria.

Built with React, Vite, Tailwind CSS v3.4 and Lucide React. The main conversion goal is WhatsApp enquiries to **+234 813 507 9396**.

## Run locally

You need Node.js 18 or newer.

```bash
npm install
npm run dev
```

Then open the local address Vite prints, usually `http://localhost:5173`.

## Build for production

```bash
npm run build
npm run preview
```

The production files are created in `dist/`.

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New > Project** and import the repository.
3. Keep the root directory as the repository root.
4. Vercel should detect **Vite**. The included `vercel.json` also sets:
   - Build command: `npm run build`
   - Output directory: `dist`
5. Click **Deploy**. No environment variables are needed.

## Project structure

```text
index.html                  SEO title, meta, Open Graph, structured data
public/images/              All website images
public/favicon.svg          Browser icon
src/data/siteData.js        Business details, products, gallery, WhatsApp links
src/components/             Navbar, Hero, About, Collection, Gallery, Contact, etc.
src/App.jsx                 Page assembly and scroll reveal
src/index.css               Tailwind and global styles
tailwind.config.js          Brand colours and fonts
```

## Updating content

### Business details and WhatsApp number

Edit `src/data/siteData.js`. Phone, WhatsApp, email, Instagram, Facebook, address and hours all live there.

### Real product catalogue

The five collection cards currently use placeholder editorial images, generic names (Collection Look 01 to 05) and "Contact us for pricing", because confirmed product names and prices were not supplied.

To use the real catalogue:

1. Put real product photos in `public/images/`.
2. Edit the `products` array in `src/data/siteData.js` with the real name, image path, description and price.
3. Each card automatically creates a WhatsApp enquiry message naming that product.

### Hero photo

`public/images/mikems-shop-hero.jpg` is the real Mikems Hair shop photo and is used as the hero background, in About, and first in the Gallery. The supplied copy is small (340px wide), so replace it with a higher-resolution original using the same filename for a sharper desktop hero. No code change is needed.

### Reviews

The reviews section is an honest empty state. Add real customer reviews, with permission, in `src/components/Reviews.jsx`. Do not add invented names, stars or quotes.

## Notes

- The contact form validates in the browser, then opens WhatsApp with the message composed. It does not silently discard submissions and needs no backend.
- The map is a Google Maps embed for the shop address, with a separate directions link.
- Hours intentionally only say "Closes at 7 PM" because opening time and days were not confirmed.
