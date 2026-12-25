# A Little Love Letter

A self-contained animated love-letter page made with HTML, CSS, Canvas 2D and vanilla JavaScript. No dependencies, image assets, API keys, backend, or build step.

## Run locally

Open `index.html` in a modern browser, or run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish on GitHub Pages

1. Put `index.html`, `style.css`, `script.js`, and `README.md` in the repository root.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/(root)`, then Save.
4. Wait for the Pages deployment to finish. Your site URL appears on the Pages settings screen.

To update an existing repository, upload these files again to the repository root and confirm **Commit changes**. GitHub will replace files with the same names.

## Customize

Edit the `CONFIG` object at the top of `script.js`:

- `message`: the five lines shown on the letter.
- `intro` and `credit`: small captions.
- `timings`: animation sequence in seconds.
- `colors`: paper, ink, rose and stem colors.
- `particleCount`: number of floating particles.

All paths are relative, so the project works from a GitHub repository subpath such as `/my-web/`.
