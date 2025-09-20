# Wanderlust — Travel Landing Page (Upgraded)

This upgraded travel landing page includes:
- Parallax hero with animated SVG icons
- Light / Dark theme toggle (saved to localStorage)
- Sticky booking CTA bar (dismissible)
- Gallery carousel with autoplay, dots, keyboard and touch navigation
- Contact form integration with Formspree (configure action attribute)
- Reveal animations for destination cards

## How to run locally
1. Unzip the project folder.
2. Open `index.html` in a modern browser (Chrome/Edge/Firefox).
3. No server required for demo mode.

## Configure Formspree
1. Sign up at https://formspree.io and create a form. You'll get an endpoint like `https://formspree.io/f/mxyzabc`.
2. Open `index.html` and replace the `action="https://formspree.io/f/{your-form-id}"` with your endpoint.
3. The form submission will use fetch to POST and show success/error messages.

## Deploy to GitHub Pages
1. Create a new GitHub repo and push the project (root) to `main` branch.
2. In GitHub: Repository → Settings → Pages → Build and deployment → Deploy from a branch → choose `main` and `/ (root)`.
3. Your site will be published at `https://your-username.github.io/repo-name/`.

## Customize
- Replace the SVGs in `assets/images/` with your own photos; update `index.html` if file names change.
- Adjust theme colors in `css/styles.css` variables.
- Modify carousel timing in `js/script.js` (`AUTOPLAY_DELAY`).

Enjoy — want me to add analytics, a booking modal, or a multi-page template next?
