# Birdie & Sheep website update

## Changes made

- Added unique, page-specific SEO titles and meta descriptions to all nine HTML pages.
- Added canonical URLs, robots directives, author and theme metadata consistently.
- Added Open Graph and Twitter sharing metadata to all pages.
- Added WebSite structured data to the homepage and BreadcrumbList structured data to the other pages.
- Added lazy loading and asynchronous decoding to images where appropriate, while prioritising the first image on the main guide pages.
- Retained the existing guide text, layout, stylesheet, scripts, Google verification tag, Ko-fi integration and cookie controls.
- Added Prettier and EditorConfig settings to make future formatting consistent.

## Validation performed

- Checked all nine HTML pages for titles, descriptions and canonical URLs.
- Checked local HTML links and asset references: no missing local references found.
- Checked that all images have alt attributes.
- Parsed all JSON-LD blocks successfully.
- Ran Node syntax checks on the JavaScript files successfully.
- Confirmed the sitemap still lists the nine published pages and robots.txt points to it.

## Files deliberately retained

Original PNG images and map source images have been retained as working/source assets. They are not safe to delete simply because the current pages use WebP versions; they may be needed for future map work or image editing. Git history is not included in this ZIP. Keep the existing `.git` folder on your laptop when copying these updates into your local repository.

## Important

The sitemap was already valid and served by GitHub Pages with HTTP 200 and `application/xml`. These updates do not guarantee that Google's Search Console sitemap warning will disappear or that pages will rank at a particular position. Recheck Search Console after publishing.
