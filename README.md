# Awesome Goozz UI

[![Verified Open-Source Showcase](https://img.shields.io/badge/Goozz%20UI-Verified%20Open--Source-b9522e?style=flat-square)](https://github.com/goozz-ui/goozz-ui)
[![Submit your project](https://img.shields.io/badge/Submit-Issue%20or%20PR-3b7d44?style=flat-square)](https://github.com/goozz-ui/awesome-goozz-ui/issues/new?template=submit-project.yml)

A curated, automatically verified showcase of open-source web games, 3D / VR / AR experiences, simulations and tools built with [**Goozz UI**](https://github.com/goozz-ui/goozz-ui).

> Every listed project is public and open-source (OSI-approved license), live over HTTPS, and checked by CI for Goozz UI usage.

## Submit your Goozz UI project

- **Issue form (no Git needed):** open [Submit a Goozz UI Project](https://github.com/goozz-ui/awesome-goozz-ui/issues/new?template=submit-project.yml). CI checks your repository, license, live URL and Goozz UI usage, then comments the result and adds the `verified` label when everything passes.
- **Pull request:** add an entry to [`data/projects.json`](./data/projects.json), run `pnpm readme:sync && pnpm verify`, and open a pull request. See [CONTRIBUTING.md](./CONTRIBUTING.md).

## Contents

- [3D / VR / AR & Spatial](#3d-vr-ar-spatial) (1)
- [Playable 2D Games](#playable-2d-games) (3)
- [Simulations & Dashboards](#simulations-dashboards) (0)
- [Starters, Tools & Templates](#starters-tools-templates) (0)
- [Verification](#verification)

## 3D / VR / AR & Spatial

WebGL, React Three Fiber, VR and AR apps using Goozz Spatial or 3D + 2D hybrid HUDs.

| Project | Description | Integration | License | Links |
| --- | --- | --- | --- | --- |
| **Pump Station (3D / VR / AR)** `official` | 3D pump station with a Test button and a pressure gauge mounted on the machine, a synced 2D schematic, chart and inspector panel, plus VR and AR placement modes. — by [0xtrou](https://github.com/0xtrou) (`3d` `webxr` `spatial` `simulation` `official`) | Goozz UI source (official example) | `MIT` | [Play](https://www.goozz.io/demos/pump-station/) · [Source](https://github.com/goozz-ui/goozz-ui) |

## Playable 2D Games

Open-source web games built with Goozz UI components and the Goozz Game Kit.

| Project | Description | Integration | License | Links |
| --- | --- | --- | --- | --- |
| **Tiny Farm** `official` | Idle farming web game: plant crops, wait for them to grow, harvest, buy upgrades in a sheet and pick a reward card when you level up. — by [0xtrou](https://github.com/0xtrou) (`farming` `idle` `game-kit` `official`) | Goozz UI source (official example) | `MIT` | [Play](https://www.goozz.io/demos/tiny-farm/) · [Source](https://github.com/goozz-ui/goozz-ui) |
| **Memory Match** `official` | Card-flipping memory puzzle: cards flip in 3D, matches wobble, and a dialog scores you with stars. — by [0xtrou](https://github.com/0xtrou) (`puzzle` `cards` `game-kit` `official`) | Goozz UI source (official example) | `MIT` | [Play](https://www.goozz.io/demos/memory-match/) · [Source](https://github.com/goozz-ui/goozz-ui) |
| **Bop the Mole** `official` | Reflex arcade game: tap the moles before they hide, 30 seconds a round, three difficulties, a timer bar and a score dialog. — by [0xtrou](https://github.com/0xtrou) (`arcade` `reflex` `game-kit` `official`) | Goozz UI source (official example) | `MIT` | [Play](https://www.goozz.io/demos/bop-the-mole/) · [Source](https://github.com/goozz-ui/goozz-ui) |

## Simulations & Dashboards

Interactive control rooms, sandboxes and telemetry apps powered by Goozz controls.

_No community entries yet — [submit one](https://github.com/goozz-ui/awesome-goozz-ui/issues/new?template=submit-project.yml)._

## Starters, Tools & Templates

Open-source game starters, editors, themes and templates built around Goozz UI.

_No community entries yet — [submit one](https://github.com/goozz-ui/awesome-goozz-ui/issues/new?template=submit-project.yml)._

## Verification

Every submission is checked locally by **Husky** hooks (`pre-commit`, `commit-msg`, `pre-push`) and in CI:

1. **Public GitHub repository and OSI open-source license** checked against the GitHub API, with a fallback to the `LICENSE` file text when GitHub cannot classify it.
2. **Live HTTPS URL** reachable with HTTP 2xx or 3xx, rejecting localhost and private addresses.
3. **Goozz UI usage** confirmed in `package.json`, `components.json`, `goozz.css` or source files (or the path named in `goozzProofPath`).
4. **Synced README**: `README.md` is generated from `data/projects.json` by `pnpm readme:sync`.

## Links

- [Goozz UI Repository](https://github.com/goozz-ui/goozz-ui)
- [Goozz UI Documentation & Playground](https://www.goozz.io)
- [Goozz UI on npm (`@goozz-ui/ui`)](https://www.npmjs.com/package/@goozz-ui/ui)
- [Goozz UI MCP Server (`@goozz-ui/mcp`)](https://www.npmjs.com/package/@goozz-ui/mcp)
