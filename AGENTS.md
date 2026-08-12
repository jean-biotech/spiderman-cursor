# Spider-Man Cursor Project

## Cursor Cloud specific instructions

- The application lives in the `how-spidey-works/` subdirectory, not the repo root. Run all `npm` commands from inside `how-spidey-works/`.
- Stack: React 19 + Vite 8, Tailwind CSS v4, Framer Motion, `html-to-image`. Package manager is npm (`package-lock.json`); requires Node 22.
- Standard scripts are defined in `how-spidey-works/package.json`:
  - `npm run dev` — Vite dev server on port `5173`.
  - `npm run build` — production build to `how-spidey-works/dist`.
  - `npm run preview` — serve the built output.
  - `npm run lint` — lint with `oxlint`.
- `npm run lint` currently emits one non-blocking pre-existing warning (`no-unused-vars` in `src/components/SpiderMan.jsx`); it still exits 0.
- `npm run build` honors an optional `BASE_PATH` env var (used by the GitHub Pages workflow, e.g. `BASE_PATH=/spiderman-cursor/`); leave it unset for local dev.
- The full app currently lives on the `cursor/how-spidey-works-1c15` branch; `main` only contains the README. Base environment/setup work on a branch that includes `how-spidey-works/` so there is code to run.
