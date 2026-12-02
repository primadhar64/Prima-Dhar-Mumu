# Prima Dhar Mumu — Creative Portfolio

A responsive, static portfolio built with HTML, CSS and vanilla JavaScript. It is ready for GitHub Pages and has no build step or backend.

## Preview locally

Open `index.html` in a browser. For the best local preview, use a simple static server or the VS Code Live Server extension. Google Fonts and Font Awesome use external CDNs; the page content and portfolio artwork are local files.

## Personalize before publishing

1. Replace `assets/images/profile.webp` with the preferred portrait (keep this filename or update its references in `index.html`).
2. Replace the 12 illustrative SVG files in `assets/portfolio/` with real project images. Update each project's title, category, description and image path in `js/script.js`. Current artwork is clearly marked as personal sample concepts.
3. Open `js/script.js` and fill in `portfolioConfig.fiverr` and the social profile URLs. Empty links stay inactive by design.
4. Check the contact details in `index.html` and the email destination in `js/script.js`.
5. Edit `assets/Prima-Dhar-Mumu-CV.html` to keep the CV in sync. The Download CV button saves this editable HTML CV; open it in a browser and choose Print / Save as PDF to make a PDF copy.

## Publish with GitHub Pages

1. Sign in to GitHub and create a new **public** repository, for example `prima-portfolio`.
2. Upload the contents of this folder to the repository root. Keep `index.html` at the root and preserve the `css`, `js` and `assets` folders.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then press **Save**.
6. After GitHub finishes deployment, use the URL shown in the Pages settings (typically `https://YOUR-USERNAME.github.io/prima-portfolio/`).
7. Whenever you update the project, commit and push the changes to `main`; Pages will publish them automatically.

## Features

- Responsive navigation, dark mode, reduced-motion support, and accessible labels.
- Portfolio filters, project descriptions, and a keyboard-friendly image lightbox.
- Contact form that opens a prefilled email in the visitor's mail app; no fake backend.
- Scroll reveals, animated counters, back-to-top control, SEO metadata, and dynamic copyright year.

The profile details and education dates are presented as supplied. Confirm all dates and figures before publishing.
