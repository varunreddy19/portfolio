# Varun Reddy Portfolio

Personal portfolio built with React + TypeScript + Vite.

## Local Run

Requirements:
- Node.js `20.19+` (or `22.12+`)

Commands:

```bash
npm install
npm run dev -- --port 3001 --host 127.0.0.1
```

## Build

```bash
npm run build
```

Build output goes to `dist/`.

## Deploy on GitHub Pages

Yes, you can deploy this directly from GitHub using GitHub Pages + Actions.

This repo now includes:
- `/.github/workflows/deploy-github-pages.yml`

### One-time setup in GitHub

1. Push this project to a GitHub repository.
2. Open repository `Settings` -> `Pages`.
3. Under `Build and deployment`, select:
   - Source: `GitHub Actions`
4. Ensure your default branch is `main`.
5. Push to `main` (or run the workflow manually from `Actions` tab).

After deploy, your site URL will be shown in the workflow run and under Pages settings.

