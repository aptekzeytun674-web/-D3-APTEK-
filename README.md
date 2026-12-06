# D3 APTEK

Static multilingual pharmacy catalogue and installable Progressive Web App.

## Run and publish

Serve the repository over HTTP or publish it with GitHub Pages. Service workers and PWA installation do not work reliably from a `file://` URL. GitHub Pages deployment may take a few minutes after a commit.

## Safely edit and publish the catalogue

1. Open `admin.html`, create/edit/delete products, then download `medicines.json`.
2. In GitHub, open **Actions → Publish medicine catalogue → Run workflow** and paste the downloaded JSON. The workflow validates its structure and commits with the repository-scoped `GITHUB_TOKEN` permission.
3. Only collaborators with permission to run Actions can publish. Never put a PAT or other GitHub credential in frontend code.

The admin page is static and is **not an authenticated private application**. Anyone can view it and edit a local draft in their own browser, but that does not change the live catalogue. Publishing requires GitHub account access. For private admin data or customer records, use server-side authentication and authorization. Never store prescriptions on this static site.

## Content and privacy

Review product names, prices, stock, prescription status, translations, images, and medical fields before publishing. Workflow validation checks structure, not medical accuracy. A qualified pharmacist must review usage and warning fields. The website is not a substitute for professional advice. Prescription photos are only previewed in the browser; users must attach them to WhatsApp themselves. No third-party analytics are enabled.
