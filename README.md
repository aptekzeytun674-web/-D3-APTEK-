# D3 APTEK

Static multilingual pharmacy catalog and Progressive Web App (PWA).

## Run locally

Serve the repository over HTTP (for example, with the VS Code Live Server extension) or publish it with GitHub Pages. Service workers and PWA installation do not work reliably when opening `index.html` directly as a `file://` URL.

## Catalog maintenance

The catalog is stored in `medicines.json`. The `admin.html` page can edit a browser-side copy and export a replacement JSON file; it does **not** save changes to GitHub or update the live catalog automatically. Review the exported JSON and commit it to the repository to publish changes.

## Important security limitation

This is a static, browser-only site. The password in `admin.html` is included in client-side source code and can be viewed or bypassed; `sessionStorage` is not authentication. Do not treat the admin page as protected and do not enter sensitive information there. Real access control and persistent catalog editing require a server-side/API implementation with authentication and authorization. A hidden admin link is not a security control.

## Pharmacy content

Keep medicine names, prices, stock status, prescription classification, usage details, warnings, and translations current and have clinical information reviewed by a qualified pharmacist. Catalog content is informational only and must not replace professional medical advice. Confirm applicable local rules before publishing medicine listings or accepting prescription images.
