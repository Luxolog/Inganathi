# Static GitHub Pages preview

This branch adds a static HTML/CSS preview at `index.html` using the existing image files under `public/images/inganathi/`.

## Enable preview

In GitHub repository Settings → Pages:
1. Under Build and deployment, choose **Deploy from a branch**.
2. Select branch `feature/github-pages-static-preview`.
3. Select folder `/ (root)`.
4. Save and wait for GitHub Pages to publish.

Preview URL: https://luxolog.github.io/Inganathi/

This is a static visual preview only. It does not run Next.js, Supabase product data, dynamic checkout, server-side enquiry form, or SMTP. The original application files are untouched. Do not switch the production app or merge this branch without review.