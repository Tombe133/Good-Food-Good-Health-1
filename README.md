# David Tombe Vegetables

A responsive React, TypeScript, and CSS homepage for David Tombe Vegetables.

## Run locally

Install Node.js, then run:

```sh
npm install
npm run dev
```

Create a production build with `npm run build`.

## Publish on GitHub Pages

Push this project to the `main` branch of a GitHub repository. In the repository, open **Settings → Pages** and set the build and deployment source to **GitHub Actions**. The included workflow builds the site and deploys it whenever `main` is updated. It sets the correct base path from the repository name automatically. Keep the source set to **GitHub Actions** so GitHub does not publish the unbuilt source files from the repository root.

The contact button calls David at **+256 776 025 489**. Update this number and the location in `src/App.tsx` if those details change.
