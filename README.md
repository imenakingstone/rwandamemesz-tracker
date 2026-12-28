# Rwanda Memes Tracker

A database-free, static SEO website for the **#rwandamemesz** hashtag and **@callme_big_king**.

## What's included
- Crawlable homepage, hashtag page, and creator page.
- SEO titles, descriptions, canonical URLs, Open Graph metadata, and JSON-LD.
- `robots.txt` and `sitemap.xml`.
- Static JSON data snapshot at `data/tracker.json`.
- Responsive dark interface; no build step or database required.
- Vercel-ready deployment configuration.

## Instagram data: important limitation
The website does not scrape Instagram. Instagram does not make the complete hashtag feed and all metrics available to arbitrary unauthenticated websites. The dashboard therefore starts in an honest **not connected** state.

To enable eligible public hashtag tracking, configure an authorized Instagram Graph API integration. You will need a suitable Instagram Professional account, the required Meta app permissions/access, an Instagram user ID, and an access token. Keep credentials out of the repository. Add them as GitHub Actions repository secrets if you later enable a scheduled API workflow.

## Deploy
Import this repository into Vercel and use the default settings (no build command; output directory is the repository root). The site can also be hosted as static files on Netlify.

## Indexing
Submit `https://rwandamemesz-tracker.vercel.app/sitemap.xml` in Google Search Console and Bing Webmaster Tools after deployment. A sitemap helps discovery but cannot force instant indexing or guarantee rankings.

Independent community project; not affiliated with Instagram or Meta.