# Chandan Kumar — Portfolio

This repository contains the source for Chandan Kumar's personal portfolio website built with React, Vite, TypeScript and Tailwind CSS.

Contents
- `src/` — React app source
- `public/` — static assets (certificates, resume, images)
- `package.json` — scripts and dependencies

Quick start

1. Install dependencies:

```bash
npm install --legacy-peer-deps
```

2. Start the dev server:

```bash
npm run dev
```

3. Open the site at the URL printed by Vite (e.g. http://localhost:5173 or 5175).

Email (Contact form)
- The contact form uses EmailJS. Configure EmailJS and set environment variables in a local `.env` file in the project root:

```env
VITE_EMAILJS_SERVICE_ID=service_xxx
VITE_EMAILJS_TEMPLATE_ID=template_xxx
VITE_EMAILJS_PUBLIC_KEY=public_xxx
```

- See `README_EMAILJS.md` for a step-by-step guide to set up EmailJS and connect a Gmail account.

Resume and certificates
- Place resume image/pdf in `public/resume/` (the app expects `public/resume/cv.png` for viewing/downloading).
- Certificates are in `public/certificates/` and linked from the Experience section.

Creating the GitHub repository and pushing (commands)

I can't push to your GitHub account without your credentials or an authenticated GitHub CLI session. Below are the exact commands you can run locally to create the remote repo and push the project.

Option A — Create repo on GitHub website (manual)
1. Create a new repository on GitHub (https://github.com/new) named `portfolio` under your account `chandan18171`.
2. Then run these commands in the project root:

```bash
# if repo isn't a git repo yet
git init
git add .
git commit -m "Initial commit — portfolio site"
git branch -M main
git remote add origin https://github.com/chandan18171/portfolio.git
git push -u origin main
```

Option B — Using GitHub CLI (if `gh` is installed and you're authenticated)

```bash
gh repo create chandan18171/portfolio --public --source=. --remote=origin --push
```

Notes
- Make sure `.env` contains production keys only on your local machine and is not committed to git. The project `.gitignore` already ignores `.env`.
- If you want me to try creating the remote or pushing from this environment, I need one of:
  - Your GitHub auth (not recommended to share), or
  - You to authenticate `gh` in this environment (run `gh auth login`), then I can run `gh repo create ...` for you.

If you'd like, I can:
- Create the local git commit for you now (I will not push). Run `git rev-parse --is-inside-work-tree` to check the repo state and I can commit the README and other changes locally.
- Or guide you step-by-step while you run the push commands locally.

---
Project maintained by Chandan Kumar. For issues or details see the `src/` code and `README_EMAILJS.md` for EmailJS setup.
# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
