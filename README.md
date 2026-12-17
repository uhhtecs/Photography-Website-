# ShotByTecc Website

Open `index.html` in a browser (or upload the whole folder to any static host: Netlify, GitHub Pages, Vercel).

## Add photos
1. Put the image in `images/`.
2. Add one line in `js/gallery-data.js`. Categories: sports, portrait, events, lifestyle.

## Set up booking
In `js/main.js` edit CONFIG: set `email` to your business email. For a form that emails you without opening the visitor's mail app, create a free Formspree form and paste its URL into `formEndpoint`.
Also replace `YOUR-BUSINESS-EMAIL@example.com` in `index.html` (it is updated automatically by JS, but this keeps no-JS visitors correct).

## Files
- index.html: structure and text
- css/style.css: look and feel (accent color is `--acc` at the top)
- js/gallery-data.js: your photos
- js/main.js: animations, gallery, viewer, form
# Photography-Website-
