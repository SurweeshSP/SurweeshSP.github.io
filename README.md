# Surweesh SP — Academic Homepage

React + TypeScript + Vite site deployed to GitHub Pages (`https://surweeshsp.github.io`).

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Assets

Add these files to `public/assets/`:

- `profile.jpg`
- `cogbench.png`
- `mathtok.png`
- `metacog.png`

Missing images are automatically hidden until added.

## Enabling the CV link

1. Place a public copy of your CV **with no phone number** at `public/assets/Surweesh-SP-CV.pdf`.
2. In `src/App.tsx`, set `SHOW_CV_LINK = true`.
3. Commit and push to `main`.
