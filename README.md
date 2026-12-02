# A Little Date

A responsive, static pixel-art invitation inspired by the supplied reference. The project has no framework, package installation, external fonts, or remote image dependencies. The local cat, bunny, city, and app icon assets are in `assets/`.

## Run locally

For a quick preview, open `index.html`. To test PWA features such as the service worker, serve the `outputs` folder locally instead:

```powershell
cd outputs
python -m http.server 8000
```

Then open `http://localhost:8000`. Browsers treat `localhost` as a secure context, so the service worker can run there.

## Personalize

Edit only `config.js` to change the site title, recipient and sender names, invitation question, note, signature, activities, colors, or local character illustration paths. Keep replacement artwork inside `assets/` and use relative paths such as `assets/my-cat.svg`.

## Deploy and share

Upload the **contents** of `outputs/` to a static host that provides HTTPS. For GitHub Pages, put these files at the root of a repository, then open **Settings → Pages**, choose the `main` branch and `/ (root)`, and save. Once Pages provides the HTTPS address, share that link. Any static HTTPS host works too.

On Android, open the link in Chrome and choose **Install app** or **Add to Home screen**. On iPhone or iPad, open it in Safari, tap **Share**, then **Add to Home Screen**. Visit the deployed site once while online to cache its essential files for offline use.

When publishing a new version, change `CACHE_NAME` in `sw.js` (for example, from `little-date-v1` to `little-date-v2`) so installed copies refresh their offline cache.
