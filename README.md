# MordvintsevaDianaFINAL.github.io
# Marilyn Monroe — Final Project

**Topic:** Portfolio / Biography website dedicated to Marilyn Monroe.

## Features implemented
- 5 pages: Home, Bio, Films, Awards, Support (contact).
- Responsive layout with Flexbox and Grid.
- External CSS (`/css/style.css`) and JS (`/js/scripts.js`).
- Contact form with client-side validation (name, email, message, password strength, confirmation).
- Real-time search for films (filters table and cards).
- Dynamic CRUD table (Create, Read, Update, Delete) with Bootstrap modal and animations.
- Film gallery with filtering and lightbox (prev/next).
- Awards table with external links to official sites.
- Animations and UI feedback implemented.

## How to run locally
1. Clone or unzip project folder.
2. Open `index.html` in browser (make sure `css/` and `js/` folders are alongside html files).
3. For full functionality (modal, search), serve via simple static server (optional):
   - `npx http-server` in project folder, or
   - use VSCode Live Server extension.

## Deployment
- Option A: GitHub Pages — push repository to GitHub, go to Settings → Pages → select `main` branch `/root`.
- Option B: Netlify — drag-and-drop project folder to Netlify drop or connect repo.

## Notes
- All images have `loading="lazy"` where appropriate.
- Uses jQuery and Bootstrap (CDN).
