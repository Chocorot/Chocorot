# Search and link previews

## Public URLs and translations

- `src/lib/public-paths.ts` lists the public pages. Each has an English, Simplified Chinese, and Japanese URL. Pages use a self-referencing canonical. Page metadata and the sitemap use the same helpers from `src/lib/seo.ts` for the three alternates and English `x-default`. [Google's localized URL guidance](https://developers.google.com/search/docs/specialty/international/localized-versions)
- Keep each page title and description in the `Metadata` namespace of all three message files. The title is complete, including the Chocorot brand, and is shared by the browser title and link previews. Tool-specific copy lives under `Metadata.appDetails`.
- Keep public routes reachable through ordinary links. About links to Websites, and Apps links to each tool in the current language. Breadcrumb JSON-LD points to those same localized canonical paths. Home carries the `WebSite` name, and About carries the `ProfilePage` and its `Person` entity. [Google's breadcrumb guidance](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb) · [Profile page guidance](https://developers.google.com/search/docs/appearance/structured-data/profile-page)

## Crawl rules and assets

- `/robots.txt` advertises `/sitemap.xml` and allows crawlers to read the Firebase demo's `noindex` meta tag. The demo is absent from the sitemap. Keep the allow rule so crawlers can see the directive. [Google's noindex guidance](https://developers.google.com/search/docs/crawling-indexing/block-indexing)
- Sitemap entries omit `lastmod` until there is a reliable source for the date of a meaningful update to each page. A fresh build alone is insufficient evidence of a content update. [Google's sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- `public/og-image.jpg` is the shared 1200 × 630 Navy LCD banner. The old `/og-image.png` URL redirects to it, and X uses the large image card. The apple-touch icon is a 180 × 180 PNG rendered from the existing light favicon.

## Verification

Use a production build to check the actual HTML a crawler receives. After running `npm run build` and `npm run start`, sample the default pages and a Chinese or Japanese tool page. Check one complete title, one description, one canonical, and four `hreflang` tags in the initial HTML. Confirm the same alternates in the sitemap, the demo's `noindex` directive, and a 404 for a missing localized path.

```sh
curl -fsS http://localhost:3000/sitemap.xml | xmllint --noout -
curl -fsS http://localhost:3000/robots.txt
curl -fsSI http://localhost:3000/og-image.jpg
npx --yes lighthouse@13.8.0 http://localhost:3000/ja/apps/q-art-scanner --only-categories=seo --chrome-flags="--headless"
```

After deployment, use Search Console's URL Inspection and Page Indexing reports to verify Google's selected canonical and indexing status. Lighthouse measures technical checks on a URL. Search Console reports what Google has crawled and indexed.
