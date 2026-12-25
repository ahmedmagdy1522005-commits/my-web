# A Little Love Letter

A responsive, deployable animated love-letter scene made with HTML, CSS, vanilla JavaScript and Canvas 2D. It uses no images, SVG, video, external fonts, libraries, APIs, backend, or build step.

## Run locally on Windows

Open CMD in this folder and run:

```bat
python -m http.server 8000
```

If `python` is not recognized, try `py -m http.server 8000`. Open `http://localhost:8000` in your browser. Keep the CMD window open while testing; press `Ctrl+C` to stop the server.

## Publish on GitHub Pages

1. Create a new **public** GitHub repository (for example `love-letter`).
2. Extract this ZIP. Upload the four files `index.html`, `style.css`, `script.js`, and `README.md` directly into the repository root (not inside an extra nested folder).
3. On GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose branch `main` and folder `/(root)`, then click **Save**.
6. Wait for the Pages deployment to finish. Your site URL will look like `https://YOUR-USERNAME.github.io/love-letter/`.

No GitHub Actions, package installation, secrets, API keys, or build command are required. The CSS and JavaScript use relative paths, so repository URLs work.

## Customize

At the top of `script.js`, edit the `CONFIG` object:

- `message`: the lines shown on the letter.
- `intro` and `credit`: small labels.
- `timings`: animation milestones in seconds.
- `colors`: paper, ink, and rose palette.
- `particleCount`: floating particle density.

The timeline is approximately 15 seconds: closed envelope, seal and flap opening, letter rising and text appearing, paper dissolving, rose stem and leaves growing, then the petals blooming. The artwork is drawn procedurally with Canvas 2D.

## Controls and accessibility

The animation starts automatically. A Replay button appears after completion. The canvas has an accessible description and the page respects reduced-motion preferences. It scales to mobile portrait and landscape layouts.
