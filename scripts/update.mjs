// Rebuilds skills/marketingsaas/plays.md from the plays on MarketingSaaS.com.
// When something changed, raises the patch version in plugin.json.
//
//   node scripts/update.mjs                  # from the live site
//   node scripts/update.mjs dist/plays.json  # from a local file
import { readFileSync, writeFileSync } from 'node:fs';

const from = process.argv[2] || 'https://www.marketingsaas.com/plays.json';
const FILE = 'skills/marketingsaas/plays.md';
const MANIFEST = '.claude-plugin/plugin.json';
const STAGES = { 'first-10': 'First 10 users', 'first-100': 'First 100 users', growth: 'Ready to grow' };

let data;
if (from.startsWith('https://')) {
  const r = await fetch(from);
  if (!r.ok) throw new Error(`${from} answered ${r.status}`);
  data = await r.json();
} else data = JSON.parse(readFileSync(from, 'utf8'));
const { plays } = data;

// Stop rather than publish a broken or half-empty library.
if (!Array.isArray(plays) || plays.length < 10) throw new Error('Too few plays. Nothing was changed.');
for (const p of plays) {
  for (const k of ['title', 'product', 'channel', 'result', 'leavesOut', 'wontWork', 'url', 'source']) {
    if (typeof p[k] !== 'string' || !p[k]) throw new Error(`${p.id}: ${k} is missing. Nothing was changed.`);
  }
  if (!STAGES[p.stage] || !p.steps?.length) throw new Error(`${p.id}: stage or steps are missing. Nothing was changed.`);
}

const out = [
  '# The plays',
  '',
  'Results are as each founder or company reported them. Nobody has audited them.',
  '',
  '## Contents',
  '',
  ...Object.entries(STAGES).flatMap(([id, label]) => plays.filter((p) => p.stage === id).map((p) => `- ${label}, ${p.channel}: ${p.title} (${p.product})`)),
  ...plays.flatMap((p) => [
    '',
    `## ${p.title} (${p.product})`,
    '',
    `- Stage: ${STAGES[p.stage]}. Channel: ${p.channel}.`,
    `- Reported result: ${p.result}`,
    `- The account leaves out: ${p.leavesOut}`,
    `- Will not work when: ${p.wontWork}`,
    '- Steps:',
    ...p.steps.map((s, i) => `  ${i + 1}. ${s}`),
    `- Play: ${p.url}`,
    `- Original account: ${p.source}`,
  ]),
  '',
].join('\n');

if (out === readFileSync(FILE, 'utf8')) {
  console.log(`No change. ${plays.length} plays.`);
} else {
  writeFileSync(FILE, out);
  const m = JSON.parse(readFileSync(MANIFEST, 'utf8'));
  const [a, b, c] = m.version.split('.').map(Number);
  m.version = `${a}.${b}.${c + 1}`;
  writeFileSync(MANIFEST, JSON.stringify(m, null, 2) + '\n');
  console.log(`Updated to ${m.version}. ${plays.length} plays.`);
}
