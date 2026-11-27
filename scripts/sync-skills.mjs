#!/usr/bin/env node
/**
 * Downloads every skill listed in sources.json at the latest upstream commit and
 * regenerates everything derived from it:
 *
 *   skills/<category>/<skill>/     the skill itself, plus UPSTREAM.md (and LICENSE when
 *                                  the skill folder has none of its own)
 *   sources.lock.json              exact upstream commit of every source
 *   THIRD_PARTY_NOTICES.md         licenses and attribution
 *   .claude-plugin/marketplace.json  one Claude Code plugin per category
 *   README.md                      the catalog between SKILLS_START / SKILLS_END
 *
 * Usage:  node scripts/sync-skills.mjs
 *         SKILLS_CACHE=/path/to/clones node scripts/sync-skills.mjs   (reuse local clones named owner_repo)
 *
 * Needs Node 18+ and git. No npm dependencies.
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SKILLS_DIR = path.join(ROOT, 'skills');
const MARKETPLACE_NAME = 'claude-toolkit';
const OWNER_NAME = process.env.TOOLKIT_OWNER || 'Yusuf';
const CACHE = process.env.SKILLS_CACHE || '';

const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'sources.json'), 'utf8'));

function git(args, opts = {}) {
  return execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], ...opts }).trim();
}

/** Returns a checkout of `repo`, from the cache when available, otherwise a fresh shallow clone. */
function checkout(repo, tmp) {
  if (CACHE) {
    const cached = path.join(CACHE, repo.replace('/', '_'));
    if (fs.existsSync(path.join(cached, '.git'))) return cached;
  }
  const dir = path.join(tmp, repo.replace('/', '_'));
  git(['clone', '--quiet', '--depth', '1', `https://github.com/${repo}.git`, dir]);
  return dir;
}

/** Minimal YAML front-matter reader for the `name` and `description` keys. */
function frontMatter(file) {
  const text = fs.readFileSync(file, 'utf8');
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return {};
  const lines = m[1].split(/\r?\n/);
  const out = {};
  for (let i = 0; i < lines.length; i++) {
    const kv = lines[i].match(/^([A-Za-z_-]+):\s*(.*)$/);
    if (!kv) continue;
    const [, key, raw] = kv;
    let value = raw.trim();
    if (value === '|' || value === '>' || value === '|-' || value === '>-' || value === '') {
      const block = [];
      while (i + 1 < lines.length && /^\s+\S/.test(lines[i + 1])) block.push(lines[++i].trim());
      value = block.join(' ');
    }
    out[key] = value.replace(/^["']|["']$/g, '').trim();
  }
  return out;
}

function cell(text, max = 170) {
  let t = String(text || '').replace(/\s+/g, ' ').replace(/\|/g, '\\|').trim();
  if (t.length > max) t = `${t.slice(0, max - 1).replace(/\s+\S*$/, '')}…`;
  return t;
}

function main() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'skills-'));
  fs.rmSync(SKILLS_DIR, { recursive: true, force: true });

  const lock = {};
  const catalog = []; // { category, name, description, repo, path }
  const seenNames = new Map();

  for (const src of manifest.sources) {
    process.stdout.write(`↓ ${src.repo} … `);
    const dir = checkout(src.repo, tmp);
    const commit = git(['-C', dir, 'rev-parse', 'HEAD']);
    lock[src.repo] = commit;

    for (const s of src.skills) {
      const from = path.join(dir, s.path);
      if (!fs.existsSync(path.join(from, 'SKILL.md'))) throw new Error(`${src.repo}: ${s.path}/SKILL.md not found`);
      const folder = s.as || path.basename(s.path);
      const to = path.join(SKILLS_DIR, s.category, folder);

      fs.cpSync(from, to, {
        recursive: true,
        dereference: true,
        filter: (p) => path.basename(p) !== '.git' && path.basename(p) !== 'node_modules',
      });

      const hasLicense = fs.readdirSync(to).some((f) => /^licen[cs]e/i.test(f));
      if (!hasLicense && src.licenseFile) fs.copyFileSync(path.join(dir, src.licenseFile), path.join(to, 'LICENSE'));

      const fm = frontMatter(path.join(to, 'SKILL.md'));
      const name = fm.name || folder;
      if (seenNames.has(name)) throw new Error(`Duplicate skill name "${name}" (${src.repo} and ${seenNames.get(name)})`);
      seenNames.set(name, src.repo);

      fs.writeFileSync(
        path.join(to, 'UPSTREAM.md'),
        [
          `# Upstream`,
          '',
          `- Source: https://github.com/${src.repo}/tree/${commit}/${s.path}`,
          `- Commit: \`${commit}\``,
          `- License: ${src.license}${hasLicense || src.licenseFile ? ' (see the license file in this folder)' : ''}`,
          src.licenseNote ? `- Note: ${src.licenseNote}` : null,
          '',
          `This folder is an unmodified copy, kept in sync by \`scripts/sync-skills.mjs\`.`,
          `Report problems and send improvements upstream.`,
          '',
        ].filter((l) => l !== null).join('\n'),
      );

      catalog.push({ category: s.category, folder, name, description: fm.description || '', repo: src.repo, path: s.path, commit });
    }
    console.log(`${src.skills.length} skill(s) @ ${commit.slice(0, 7)}`);
  }

  // sources.lock.json
  fs.writeFileSync(path.join(ROOT, 'sources.lock.json'), `${JSON.stringify(lock, null, 2)}\n`);

  // .claude-plugin/marketplace.json — one plugin per category
  const categories = Object.keys(manifest.categories);
  const marketplace = {
    $schema: 'https://json.schemastore.org/claude-code-marketplace.json',
    name: MARKETPLACE_NAME,
    owner: { name: OWNER_NAME },
    metadata: { description: 'Curated Claude Code skills for Laravel/PHP, mobile, game, desktop, MCP and everyday development.', version: '1.0.0' },
    plugins: categories
      .filter((c) => catalog.some((x) => x.category === c))
      .map((c) => ({
        name: c,
        description: manifest.categories[c],
        source: './',
        strict: false,
        skills: catalog.filter((x) => x.category === c).map((x) => `./skills/${c}/${x.folder}`),
      })),
  };
  fs.mkdirSync(path.join(ROOT, '.claude-plugin'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, '.claude-plugin', 'marketplace.json'), `${JSON.stringify(marketplace, null, 2)}\n`);

  // THIRD_PARTY_NOTICES.md
  const notices = [
    '# Third-party notices',
    '',
    'Everything under `skills/` was written by the authors below and is redistributed under their licenses.',
    'Each skill folder also carries its license file and an `UPSTREAM.md` with the exact source commit.',
    'The MCP servers under `mcp/servers/` are git submodules: they point at the upstream repositories and are not copied here.',
    '',
    '| Source | License | Commit | Skills |',
    '|---|---|---|---|',
    ...manifest.sources.map((s) => {
      const list = catalog.filter((x) => x.repo === s.repo).map((x) => `\`${x.name}\``).join(', ');
      return `| [${s.repo}](https://github.com/${s.repo}) | ${s.license}${s.licenseNote ? ` (${s.licenseNote})` : ''} | \`${lock[s.repo].slice(0, 7)}\` | ${list} |`;
    }),
    '',
  ].join('\n');
  fs.writeFileSync(path.join(ROOT, 'THIRD_PARTY_NOTICES.md'), notices);

  // README catalog
  const readmePath = path.join(ROOT, 'README.md');
  if (fs.existsSync(readmePath)) {
    const blocks = categories
      .filter((c) => catalog.some((x) => x.category === c))
      .map((c) => {
        const rows = catalog
          .filter((x) => x.category === c)
          .map((x) => `| [\`${x.name}\`](skills/${c}/${x.folder}/SKILL.md) | ${cell(x.description)} | [${x.repo}](https://github.com/${x.repo}) |`);
        return [
          `<details>`,
          `<summary><b>${c}</b> · ${rows.length} skills · ${manifest.categories[c]}</summary>`,
          '',
          '| Skill | What it does | Author |',
          '|---|---|---|',
          ...rows,
          '',
          '</details>',
        ].join('\n');
      });
    const body = [`**${catalog.length} skills** from **${manifest.sources.length} open-source repositories.**`, '', ...blocks].join('\n\n');
    const readme = fs.readFileSync(readmePath, 'utf8');
    const next = readme.replace(/(<!-- SKILLS_START -->)[\s\S]*?(<!-- SKILLS_END -->)/, (_, a, b) => `${a}\n${body}\n${b}`);
    fs.writeFileSync(readmePath, next);
  }

  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`\n✓ ${catalog.length} skills in ${categories.length} categories`);
}

try {
  main();
} catch (err) {
  console.error(`\n✗ ${err.message}`);
  process.exit(1);
}
