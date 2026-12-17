# KUDI Café
Run npm ci and npm run dev. Use npm run build to create dist, then npm run preview. Netlify uses netlify.toml.

Edit menu.json before release. Each row contains category, product name, description numeric INR price or null, the expanded product description and the image path relative to public/. Set hours to a confirmed text string. Replace public/0.webp through 5.webp and public/products/*.webp with matching dishes and 6 through 8 with real café photography. Update the sample labels in main.tsx once confirmed.

The 120 rendered frames are included. Optional regeneration with python prep.py requires Pillow, numpy and opencv-python and replaces all public photography, logo, texture and frames. The artwork is a 2D illustration animated with regional transforms. Canvas draws the pour. Run node test.mjs with Chrome installed after building for desktop and phone previews.
