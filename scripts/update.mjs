// Copies the skill from MarketingSaaS.com: the rules (SKILL.md) from /skill.md
// and the plays (plays.md) from /plays.json. The site is the one place to edit both.
// When something changed, raises the patch version in plugin.json.
//
//   node scripts/update.mjs               # from the live site
//   node scripts/update.mjs ../site/dist  # from a local build
import { readFileSync, writeFileSync } from 'node:fs';

const from = process.argv[2] || 'https://www.marketingsaas.com';
const RULES = 'skills/marketingsaas/SKILL.md';
const FILE = 'skills/marketingsaas/plays.md';
const MANIFEST = '.claude-plugin/plugin.json';

const read = async (name) => {
  if (!from.startsWith('https://')) return readFileSync(`${from}/${name}`, 'utf8');
  const r = await fetch(`${from}/${name}`);
  if (!r.ok) throw new Error(`${from}/${name} answered ${r.status}`);
  return r.text();
};
const { plays } = JSON.parse(await read('plays.json'));
const rules = await read('skill.md');

// Stop rather than publish a broken or half-empty library.
if (!Array.isArray(plays) || plays.length < 10) throw new Error('Too few plays. Nothing was changed.');
for (const p of plays) {
  for (const k of ['title', 'product', 'who', 'problemLabel', 'reported', 'result', 'leavesOut', 'wontWork', 'url', 'source']) {
    if (typeof p[k] !== 'string' || !p[k]) throw new Error(`${p.id}: ${k} is missing. Nothing was changed.`);
  }
  if (!p.steps?.length) throw new Error(`${p.id}: steps are missing. Nothing was changed.`);
}

if (!rules.startsWith('---\nname: marketingsaas\n') || !rules.includes('\n## Rules\n') || rules.includes('{{')) {
  throw new Error('skill.md does not look right. Nothing was changed.');
}

const out = [
  '# The plays',
  '',
  'Each one is an account from 2025 or later. Results are as each founder reported them. Nobody has audited them.',
  '',
  '## Contents',
  '',
  ...plays.map((p) => `- ${p.problemLabel}: ${p.title} (${p.product})`),
  ...plays.flatMap((p) => [
    '',
    `## ${p.title} (${p.product})`,
    '',
    `- Problem: ${p.problemLabel}`,
    `- Who did it: ${p.product}, ${p.who}`,
    `- What they reported (${p.reported}): ${p.result}`,
    `- What the story leaves out: ${p.leavesOut}`,
    `- Won't work when: ${p.wontWork}`,
    '- Steps:',
    ...p.steps.map((s, i) => `  ${i + 1}. ${s}`),
    `- Play: ${p.url}`,
    `- Original account: ${p.source}`,
  ]),
  '',
].join('\n');

if (out === readFileSync(FILE, 'utf8') && rules === readFileSync(RULES, 'utf8')) {
  console.log(`No change. ${plays.length} plays.`);
} else {
  writeFileSync(FILE, out);
  writeFileSync(RULES, rules);
  const m = JSON.parse(readFileSync(MANIFEST, 'utf8'));
  const [a, b, c] = m.version.split('.').map(Number);
  m.version = `${a}.${b}.${c + 1}`;
  writeFileSync(MANIFEST, JSON.stringify(m, null, 2) + '\n');
  console.log(`Updated to ${m.version}. ${plays.length} plays.`);
}
