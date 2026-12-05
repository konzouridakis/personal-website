# Deploy to GitHub Pages

This website is compiled into static HTML, CSS, JavaScript, and locally bundled fonts. It uses no database, authentication, server functions, or external font service. All four pages are rendered at build time. A server is used during development/build only, not on GitHub Pages.

## Automatic deployment

1. Put the source in your GitHub repository on the `main` branch.
2. Open **Settings → Pages** in that repository.
3. Under **Build and deployment**, choose **GitHub Actions**.
4. Run **Deploy static website to GitHub Pages** under **Actions**, or push a change to `main`.

The included workflow detects the GitHub Pages base path, builds every page, verifies the static output, and deploys only `dist/client`. It supports both `username.github.io` repositories and project repositories such as `username.github.io/my-website/`.

## Build locally

```bash
bun install --frozen-lockfile
GITHUB_PAGES=true VITE_SITE_BASE=/ bun run build
bun run scripts/check-static-output.ts dist/client
```

For a project repository, use `VITE_SITE_BASE=/your-repository/` instead. Serve the resulting files under that same path when testing. Upload the **contents** of `dist/client`, not the project source or the server output. The verifier also creates `.nojekyll`.

## Content

The shared profile, interests, education, and work history are in `src/lib/profile.ts`. The website's appearance is defined in `src/styles.css`. No photographs are used. The email link opens a visitor's mail application; it does not send or store messages itself.
