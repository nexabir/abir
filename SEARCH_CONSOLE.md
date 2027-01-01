# Checking Google Search Console

Search Console shows whether Google has found, indexed and read the site. It is the only place to see this. The site is verified as `https://nexabir.com/`, with the verification tag in `index.html`. Keep that tag in place, or the site loses verification.

Open it at https://search.google.com/search-console and sign in with the Google account that owns the property.

## What to check, and when

**Wait a few days after each change.** Google does not index new pages immediately. Checking earlier than about a week usually shows nothing new.

1. **Sitemaps** (left menu)
   - `https://nexabir.com/sitemap.xml` should show **Success**.
   - "Discovered pages" should be 19 (home, the 6 project pages, Privacy, Terms and the 10 blog posts). It should rise when you add posts and you update `public/sitemap.xml`.
   - "Last read" should update after Google rereads the sitemap. It can take days.

2. **Pages** (under Indexing)
   - "Indexed" shows pages Google has added to search results.
   - "Not indexed" shows pages Google has found but not added, with a reason. Common reasons are "Discovered – currently not indexed" (Google is still deciding) and "Crawled – currently not indexed" (Google read it and chose not to index it yet). Neither is an error, but both usually mean the page needs more time or more links to it.
   - Check for errors such as "Server error" or "Soft 404". Those need fixing.

3. **Performance** (left menu)
   - Shows clicks, impressions and average position for search queries. It is empty until Google shows the site in results. Look at it after a few weeks.

## Requesting indexing for one page

Use this only for an important page that changed, such as the home page or a new post. You do not need it for every post.

1. Paste the full URL in the search box at the top (for example `https://nexabir.com/project/marketing-erp-app/`).
2. If the page is not indexed, click **Request indexing**.
3. Wait for "Indexing requested". Google limits how many requests you can make per day, so do not repeat requests.

## URLs to use

Use the trailing-slash form, because the host redirects the other form:

- `https://nexabir.com/`
- `https://nexabir.com/blog/<id>/`

## When to do something

- **A post is missing from the sitemap** → add it to `public/sitemap.xml`, commit, push, and resubmit `sitemap.xml` in Sitemaps.
- **A post's text or layout changed, or a post was added** → run `npm run prerender`, then commit `prerendered/` (see `PRERENDER.md`). Otherwise Google reads the old text.
- **Pages show "Server error" or "Soft 404"** → check that the page loads directly at its URL, then ask for help with the error.
- **Nothing is indexed after a month** → check that the sitemap is Success and the home page is indexed. If it is, the likely cause is thin content or few links to the site, not a technical problem.
