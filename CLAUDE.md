# airbornemotolabs.ca

Website for AirBorne MotoLabs, a mobile dirt bike and off-road mechanic serving the GTA.
Astro static site, hosted free on GitHub Pages. **This repo is public.**

## Commands
- `npm run dev`: local site at http://localhost:4321
- `npm run build`: builds to `dist/`. Fails if a service page's title or description is the wrong length.
- `npm run icons`: rebuilds the favicon, app icons and share image from `assets/logo-source.png`
- `npm run photos -- "<folder>"`: resizes job photos into `public/photos/` and removes GPS data

## Where things are
- `src/data/business.ts`: name, phone, areas, fee, hours, form address. Change facts here, not in pages. The fee is also explained in text on the service area, FAQ and dirt bike pages.
- `src/content/services/*.md`: one file per service page. The file name is the URL.
- `src/pages/`: home, service area, FAQ, quote, thanks, 404, `sitemap.xml.ts`
- `src/layouts/Base.astro`: titles, canonical, share tags, structured data, header and footer

## Hosting
- Push to `main` runs `.github/workflows/deploy.yml`, which builds and publishes. Push only after the owner confirms the change, then check the live site before calling it done.
- Repo variable `PUBLIC_PREVIEW=true` adds noindex to every page. It must be removed for the real domain.
- DNS is managed at Netlify. Never delete the `google-site-verification` TXT record.
- Keep the sitemap at `/sitemap.xml`. Google and Bing already have that address.

## Quote form (easy to break)
- GitHub Pages can't receive forms. The form posts to the previous site, kept at `forms.airbornemotolabs.ca` on Netlify, which emails the owner.
- Don't rename fields, remove `form-name` or `bot-field`, or change `photo1` to `photo3` without changing the old site too.
- If the Netlify site is paused or deleted, quote requests stop. After any form change, send a real test and have the owner confirm the email arrived.

## Content rules from the owner
- Use both "e-dirt bikes" and "electric dirt bikes". Never name e-dirt bike brands.
- Anywhere in the GTA for a service call fee. Don't present it as a one-city business, and don't make copy-paste city pages.
- Dirt bikes are the specialty and get full service. Don't promise full engine or suspension rebuilds on ATVs, side-by-sides or street bikes.
- Never invent prices, hours, experience, reviews, guarantees or photos. Leave it out until the owner supplies it.
- No home address anywhere. No customer names, plates or addresses in text or photos.
- Keep the site uncluttered. Add a page only when there is real content or search data behind it.
- If a request could hurt search ranking, stop and explain the pros and cons first.
- Canadian spelling, plain words.

## SEO checklist for a new page
Title 25 to 60 characters, description 70 to 160, both unique. One H1. At least 250 useful words. Links to and from related pages. Added to `sitemap.xml.ts` if it isn't a service file. No review-star markup.

## Waiting on the owner
Job photos (then build `/our-work/`), About text (then `/about/`), real opening hours (`openingHours` in `business.ts`, matching Google).
