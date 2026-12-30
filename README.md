# RAM150 GPS Help Website

## Shared header management
Edit the `<template id="shared-site-header">` section in `index.html` to change the site header and navigation. `header.js` loads that template on the homepage and every article page. Keep the template ID unchanged.

The three navigation buttons use `href="#"` as requested:
- Update Now
- Login Now
- Get Support

## Package contents
- `index.html` — homepage and master header template
- `header.js` — shared header loader
- `style.css` — shared styles
- `articles/` — 100 article pages
- `sitemap.xml` — homepage and all 100 supplied article URLs
- `robots.txt` — crawler instructions
- `404.html` — not-found page

## Publish
Upload the contents of this ZIP to the root of the `ram150gps.github.io` repository. Preserve the `articles/` folder. All supplied article slugs are retained exactly.

Each article has a title derived from its URL, title-specific meta description and keywords, canonical URL, Open Graph metadata, and original informational content. Product and account procedures can vary; use the current instructions from the relevant service provider.
