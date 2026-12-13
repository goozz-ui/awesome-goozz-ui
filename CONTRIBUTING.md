# Contributing to Awesome Goozz UI

Thank you for sharing what you built with [Goozz UI](https://github.com/goozz-ui/goozz-ui)!

Every project listed here must be **open-source**, **playable or inspectable live**, and **verifiably built with Goozz UI**. Both pull requests and GitHub Issues are automatically verified by CI.

## Eligibility requirements

1. **Public GitHub repository** with an **OSI-approved open-source license** (e.g. `MIT`, `Apache-2.0`, `BSD-3-Clause`, `MPL-2.0`, `GPL-3.0`, `ISC`, `Unlicense`, `Zlib`, `CC0-1.0`) detectable via GitHub's license API.
2. **Live HTTPS URL** (`liveUrl`) where anyone can play or test the app without a paywall (returns HTTP 200/3xx; no `localhost` or private IPs).
3. **Verifiable Goozz UI usage** in the repository:
   - `@goozz-ui/ui` or `@goozz-ui/ui/spatial` in `package.json`, **or**
   - Goozz UI shadcn GitHub Registry items (`goozz-ui/goozz-ui/...` or the `@goozz` namespace) in `components.json` or source files, **or**
   - Goozz UI stylesheet/tokens (`goozz.css`, `gz-button`, `gz-card`, `data-palette`).
   - Optionally point `goozzProofPath` at the exact file in your repo (for example `package.json`, `apps/web/package.json`, or `src/App.tsx`).
4. **Clear, honest description**: concise 1-sentence tagline (10–200 characters) and up to 5 lowercase tags.

## Two ways to submit

### Option A — Submit via GitHub Issue (no Git setup needed)

1. Open the **[Submit a Goozz UI Project](https://github.com/goozz-ui/awesome-goozz-ui/issues/new?template=submit-project.yml)** issue form.
2. Fill in every field (repo URL, live URL, license, Goozz UI usage, proof path, optional screenshot).
3. Our GitHub Action automatically verifies your repo, license, live URL, and Goozz UI usage, posts the verification report on the issue, and adds the `verified` label when everything passes.

### Option B — Submit directly via Pull Request (fastest merge)

1. Fork this repository and install dependencies (`pnpm install` — activates Husky hooks automatically).
2. Add your entry to `data/projects.json` under `"projects"`:
   ```json
   {
     "slug": "my-goozz-game",
     "name": "My Goozz Game",
     "tagline": "A short, concrete description of what players do.",
     "category": "2d-games",
     "repoUrl": "https://github.com/your-handle/my-goozz-game",
     "liveUrl": "https://my-goozz-game.example.com",
     "license": "MIT",
     "goozzUsage": "npm-package",
     "goozzProofPath": "package.json",
     "previewImage": "https://raw.githubusercontent.com/your-handle/my-goozz-game/main/screenshot.png",
     "author": {
       "name": "Your Name",
       "github": "your-handle"
     },
     "tags": ["rpg", "inventory"]
   }
   ```
3. Regenerate `README.md` and run verification locally:
   ```bash
   pnpm readme:sync
   pnpm verify
   pnpm test
   ```
4. Commit using Conventional Commits (for example `feat(showcase): add My Goozz Game`) — Husky runs `pre-commit`, `commit-msg`, and `pre-push` checks automatically.
5. Open a Pull Request and complete the PR checklist.

## Valid categories

- `3d-spatial` — 3D / VR / AR & Spatial (`@goozz-ui/ui/spatial`, React Three Fiber, WebXR)
- `2d-games` — Playable 2D Games
- `simulations` — Simulations & Dashboards
- `tools-templates` — Starters, Tools & Templates

## Valid `goozzUsage` values

- `npm-package` — uses `@goozz-ui/ui`
- `shadcn-registry` — copies components via `npx shadcn@latest add goozz-ui/goozz-ui/...`
- `spatial` — uses `@goozz-ui/ui/spatial` (3D / VR / AR)
- `css-only` — uses `goozz.css` / `gz-*` classes directly
