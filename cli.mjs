#!/usr/bin/env node
// antislop check: lists the marks of AI-built pages found in HTML files.
//
//   npx github:richyrach/antislop check index.html
//   npx github:richyrach/antislop check dist/ --max 3
//
// It reads source text only. It does not render the page or judge whether the
// design is good. Treat each mark as a question to answer, not a verdict.

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, extname } from 'node:path';
import { detect, RULE_LIST } from './evals/detect.mjs';

const HELP = `antislop check <file or folder> [...] [options]

Lists the marks of AI-built pages found in HTML files.

Options
  --max <n>   exit with code 1 if any page has more than n marks (for CI)
  --json      print JSON
  --rules     list every mark the checker looks for
  --help      show this

It reads source text only. A mark is a question to answer, not a verdict:
each one is fine when the subject gives a reason for it.
Guide: https://github.com/richyrach/antislop`;

const args = process.argv.slice(2);
if (args[0] === 'check') args.shift();
if (!args.length || args.includes('--help') || args.includes('-h')) { console.log(HELP); process.exit(args.length ? 0 : 2); }

if (args.includes('--rules')) {
  const name = { 0: 'Honesty, words and craft', 1: 'Wave 1: template SaaS', 2: 'Wave 2: tasteful slop' };
  for (const w of [1, 2, 0]) {
    console.log(`\n${name[w]}`);
    for (const r of RULE_LIST.filter((r) => r.wave === w)) console.log(`  ${r.id.padEnd(17)} ${r.label}`);
  }
  process.exit(0);
}

const json = args.includes('--json');
const maxAt = args.indexOf('--max');
const max = maxAt >= 0 ? Number(args[maxAt + 1]) : null;
if (maxAt >= 0 && !Number.isFinite(max)) { console.error('--max needs a number'); process.exit(2); }
const targets = args.filter((a, i) => !a.startsWith('--') && !(maxAt >= 0 && i === maxAt + 1));

const SKIP = new Set(['node_modules', '.git', '.next', '.cache', 'coverage']);
function collect(p, out) {
  let st;
  try { st = statSync(p); } catch { console.error(`not found: ${p}`); process.exitCode = 2; return; }
  if (st.isDirectory()) {
    for (const name of readdirSync(p)) if (!SKIP.has(name) && !name.startsWith('.')) collect(join(p, name), out);
  } else if (['.html', '.htm'].includes(extname(p).toLowerCase()) || targets.includes(p)) out.push(p);
}
const files = [];
for (const t of targets) collect(t, files);
if (!files.length) { console.error('No HTML files found.'); process.exit(2); }

const results = files.map((f) => ({ file: relative(process.cwd(), f) || f, marks: detect(readFileSync(f, 'utf8')) }));

if (json) {
  console.log(JSON.stringify(results, null, 2));
} else {
  for (const { file, marks } of results) {
    console.log(`\n${file}  ${marks.length} mark${marks.length === 1 ? '' : 's'}`);
    for (const m of marks) console.log(`  ${m.id.padEnd(17)} ${m.label}  (${m.evidence})`);
  }
  const total = results.reduce((a, r) => a + r.marks.length, 0);
  console.log(`\n${results.length} page${results.length === 1 ? '' : 's'}, ${total} mark${total === 1 ? '' : 's'}.`
    + (total ? ' Each one is fine if the subject gives a reason for it. See https://github.com/richyrach/antislop' : ''));
}

if (max !== null && results.some((r) => r.marks.length > max)) process.exitCode = 1;
