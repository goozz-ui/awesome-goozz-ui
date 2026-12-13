#!/usr/bin/env node
// Generates README.md deterministically from data/projects.json.
//   node scripts/sync-readme.mjs          write README.md
//   node scripts/sync-readme.mjs --check  exit 1 if README.md is out of date
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const AWESOME_REPO = "https://github.com/goozz-ui/awesome-goozz-ui";
const GOOZZ_REPO = "https://github.com/goozz-ui/goozz-ui";
const SUBMIT_URL = `${AWESOME_REPO}/issues/new?template=submit-project.yml`;

const USAGE_LABEL = {
  "npm-package": "npm (`@goozz-ui/ui`)",
  "shadcn-registry": "shadcn GitHub Registry",
  spatial: "Goozz Spatial (`@goozz-ui/ui/spatial`)",
  "css-only": "CSS only (`goozz.css`)",
  "in-repo": "Goozz UI source (official example)",
};

const cell = (s) => String(s ?? "").replace(/\|/g, "\\|").replace(/\r?\n/g, " ");

export function renderReadme(data) {
  const lines = [
    "# Awesome Goozz UI",
    "",
    `[![Verified Open-Source Showcase](https://img.shields.io/badge/Goozz%20UI-Verified%20Open--Source-b9522e?style=flat-square)](${GOOZZ_REPO})`,
    `[![Submit your project](https://img.shields.io/badge/Submit-Issue%20or%20PR-3b7d44?style=flat-square)](${SUBMIT_URL})`,
    "",
    `A curated, automatically verified showcase of open-source web games, 3D / VR / AR experiences, simulations and tools built with [**Goozz UI**](${GOOZZ_REPO}).`,
    "",
    "> Every listed project is public and open-source (OSI-approved license), live over HTTPS, and checked by CI for Goozz UI usage.",
    "",
    "## Submit your Goozz UI project",
    "",
    `- **Issue form (no Git needed):** open [Submit a Goozz UI Project](${SUBMIT_URL}). CI checks your repository, license, live URL and Goozz UI usage, then comments the result and adds the \`verified\` label when everything passes.`,
    "- **Pull request:** add an entry to [`data/projects.json`](./data/projects.json), run `pnpm readme:sync && pnpm verify`, and open a pull request. See [CONTRIBUTING.md](./CONTRIBUTING.md).",
    "",
    "## Contents",
    "",
  ];

  for (const cat of data.categories) {
    const count = data.projects.filter((p) => p.category === cat.id).length;
    const anchor = cat.title.toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-");
    lines.push(`- [${cat.title}](#${anchor}) (${count})`);
  }
  lines.push("- [Verification](#verification)", "");

  for (const cat of data.categories) {
    lines.push(`## ${cat.title}`, "", cat.description, "");
    const list = data.projects.filter((p) => p.category === cat.id);
    if (!list.length) {
      lines.push(`_No community entries yet — [submit one](${SUBMIT_URL})._`, "");
      continue;
    }
    lines.push("| Project | Description | Integration | License | Links |");
    lines.push("| --- | --- | --- | --- | --- |");
    for (const p of list) {
      const badge = p.official ? " `official`" : "";
      const authorLink = `[${cell(p.author.name)}](https://github.com/${p.author.github})`;
      const tags = p.tags.map((t) => `\`${t}\``).join(" ");
      const desc = `${cell(p.tagline)} — by ${authorLink} (${tags})`;
      const links = `[Play](${p.liveUrl}) · [Source](${p.repoUrl})`;
      lines.push(`| **${cell(p.name)}**${badge} | ${desc} | ${USAGE_LABEL[p.goozzUsage] ?? cell(p.goozzUsage)} | \`${p.license}\` | ${links} |`);
    }
    lines.push("");
  }

  lines.push(
    "## Verification",
    "",
    "Every submission is checked locally by **Husky** hooks (`pre-commit`, `commit-msg`, `pre-push`) and in CI:",
    "",
    "1. **Public GitHub repository and OSI open-source license** checked against the GitHub API, with a fallback to the `LICENSE` file text when GitHub cannot classify it.",
    "2. **Live HTTPS URL** reachable with HTTP 2xx or 3xx, rejecting localhost and private addresses.",
    "3. **Goozz UI usage** confirmed in `package.json`, `components.json`, `goozz.css` or source files (or the path named in `goozzProofPath`).",
    "4. **Synced README**: `README.md` is generated from `data/projects.json` by `pnpm readme:sync`.",
    "",
    "## Links",
    "",
    `- [Goozz UI Repository](${GOOZZ_REPO})`,
    "- [Goozz UI Documentation & Playground](https://www.goozz.io)",
    "- [Goozz UI on npm (`@goozz-ui/ui`)](https://www.npmjs.com/package/@goozz-ui/ui)",
    "- [Goozz UI MCP Server (`@goozz-ui/mcp`)](https://www.npmjs.com/package/@goozz-ui/mcp)",
    "",
  );

  return lines.join("\n");
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const check = process.argv.includes("--check");
  const data = JSON.parse(readFileSync(join(root, "data/projects.json"), "utf8"));
  const expected = renderReadme(data);
  const readmePath = join(root, "README.md");

  if (check) {
    const current = existsSync(readmePath) ? readFileSync(readmePath, "utf8") : "";
    if (current !== expected) {
      console.error("README.md is out of sync with data/projects.json. Run: pnpm readme:sync");
      process.exit(1);
    }
    console.log("README.md is in sync with data/projects.json.");
  } else {
    writeFileSync(readmePath, expected);
    console.log(`Generated README.md (${data.projects.length} projects across ${data.categories.length} categories).`);
  }
}
