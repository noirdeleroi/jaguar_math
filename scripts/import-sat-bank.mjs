import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { createClient } from '@supabase/supabase-js';
import { renderToString } from 'katex';
import { pilot, extras } from '../data/sat-bank-pilot.mjs';
import { expansionBatches } from '../data/sat-expansion/bank.mjs';
import { geometryBatches } from '../data/sat-expansion/geometry-objectives.mjs';
import { expressionBatches } from '../data/sat-expansion/expression-objectives.mjs';
import { focusBatches } from '../data/sat-expansion/lesson-focus.mjs';
import { varietyBatches } from '../data/sat-expansion/variety-objectives.mjs';
import { analysisBatches } from '../data/sat-expansion/analysis-objectives.mjs';
import { nonlinearBatches } from '../data/sat-expansion/nonlinear-objectives.mjs';
import { advancedBatches } from '../data/sat-expansion/advanced-objectives.mjs';
import { algebraBatches } from '../data/sat-expansion/algebra-objectives.mjs';
import { lineCollection, lineReuse, parallelLinesBatch } from '../data/sat-expansion/parallel-lines.mjs';

const readJson = (file) => JSON.parse(readFileSync(new URL(file, import.meta.url), 'utf8'));
const taxonomy = readJson('../data/sat_taxonomy.json');
const skills = new Map(readJson('../data/skills.json').skills.map((skill) => [skill.code, skill]));
const combinedSkill = 'Nonlinear equations in one variable and systems of equations in two variables';
const allowedCategories = new Map(taxonomy.domains.map(({ code, name, skills: labels }) => [code, {
  name,
  labels: new Set(labels.map((label) => code === 'ADVANCED_MATH' && ['Nonlinear equations in one variable', 'Systems of equations in two variables'].includes(label) ? combinedSkill : label)),
}]));

function hash(value) {
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}

function validateMath(text) {
  const parts = text.split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g);
  for (const [index, part] of parts.entries()) {
    if (index % 2 === 0) {
      if (part.includes('$')) throw new Error(`Unmatched math delimiter in ${text}`);
      continue;
    }
    const block = part.startsWith('$$');
    const width = block ? 2 : 1;
    renderToString(part.slice(width, -width), { displayMode: block, throwOnError: true });
  }
}

function prepare([domain, satSkill, difficulty, [jaguarSkill, topic, representation, prompt, answer, explanation, choices]], index, itemCode, authoringDate, graphExpressions) {
  if (representation === 'graphing_calculator' && (!Array.isArray(graphExpressions) || !graphExpressions.length ||
    graphExpressions.some(expression => typeof expression !== 'string' || !expression.trim()))) {
    throw new Error(`Missing graph inputs for ${itemCode}`);
  }
  const category = allowedCategories.get(domain);
  const skill = skills.get(jaguarSkill);
  if (!category?.labels.has(satSkill) || !skill?.active || skill.sat.domain !== category.name) {
    throw new Error(`Invalid SAT classification for item ${index + 1}: ${domain} / ${satSkill} / ${jaguarSkill}`);
  }
  const expectedLabels = satSkill === combinedSkill ? ['Nonlinear equations in one variable', 'Systems of equations in two variables'] : [satSkill];
  if (!expectedLabels.some((label) => skill.sat.skills.includes(label))) throw new Error(`Invalid skill crosswalk for item ${index + 1}`);
  if (![2, 3, 4].includes(difficulty) || [topic, representation, prompt, answer, explanation].some((value) => !value?.trim())) {
    throw new Error(`Incomplete item ${index + 1}`);
  }
  const options = choices?.map((text, choiceIndex) => ({ id: 'ABCD'[choiceIndex], text })) ?? null;
  if (options ? options.length !== 4 || new Set(choices).size !== 4 || !options.some(({ id }) => id === answer) : !/^[+-]?\d+(\.\d+)?$/.test(answer)) {
    throw new Error(`Invalid answer contract for item ${index + 1}`);
  }
  [prompt, explanation, ...(choices ?? [])].forEach(validateMath);

  const contentHash = hash([prompt.trim().replace(/\s+/g, ' '), choices?.slice().sort() ?? null]);
  const item = {
    itemCode,
    contentHash, origin: 'original_generated', domain, satSkill, difficulty, jaguarSkill, topic, representation,
    prompt, explanation, answer, options, type: options ? 'multiple_choice' : 'numeric',
    provenance: {
      author: 'Codex', authoringDate, language: 'en', assessment: 'SAT Math',
      taxonomyVersion: taxonomy.version, sourceKind: 'independently_authored',
      difficultyBasis: 'editorial_estimate', usage: 'practice', calculatorPolicy: 'digital_sat',
      administrationDate: null, verification: 'worked_solution_and_render_validation',
      ...(graphExpressions ? { graphExpressions } : {}),
    },
  };
  return { ...item, recordHash: hash(item) };
}

const rows = pilot.flatMap(([domain, skill, items]) => items.map((item, index) => [domain, skill, index + 2, item])).concat(extras);
const args = process.argv.slice(2);
const editions = ['--expansion', '--practice', '--graphing', '--lines', '--algebra', '--advanced', '--nonlinear', '--analysis', '--geometry', '--expressions', '--variety', '--focus'];
if (args.some(arg => arg !== '--apply' && !editions.includes(arg)) || args.filter(arg => editions.includes(arg)).length > 1) {
  throw new Error(`Select at most one of ${editions.join(', ')}, with optional --apply`);
}
const pilotBatch = {
  batchCode: 'sat-math-pilot-20261207',
  items: rows.map((row, i) => prepare(row, i, `JMSAT-20261207-${String(i + 1).padStart(3, '0')}`, '2026-12-07')),
  collectionCodes: [],
};
function prepareEdition(date, edition = date.replaceAll('-', '')) {
  return expansionBatches(edition).map(({ batchCode, entries }) => ({
    batchCode,
    items: entries.map(({ row, itemCode, graphExpressions }, i) => prepare(row, i, itemCode, date, graphExpressions)),
    collection: 'Quadratics',
    collectionCodes: entries.filter(entry => entry.collection === 'Quadratics').map(entry => entry.itemCode),
  }));
}

const edition = editions.find(flag => args.includes(flag));
const through = flag => editions.indexOf(edition) >= editions.indexOf(flag);
const history = [[pilotBatch]];
if (through('--expansion')) history.push(prepareEdition('2026-12-09'));
if (through('--practice')) history.push(prepareEdition('2026-12-13'));
if (through('--graphing')) history.push(prepareEdition('2026-12-13', '20261213G'));
if (through('--lines')) {
  const { batchCode, entries } = parallelLinesBatch();
  history.push([{
    batchCode,
    items: entries.map(({ row, itemCode, graphExpressions }, i) => prepare(row, i, itemCode, '2026-12-15', graphExpressions)),
    collection: lineCollection,
    collectionCodes: [...entries.map(entry => entry.itemCode), ...lineReuse],
  }]);
}
for (const [flag, build] of [
  ['--algebra', algebraBatches],
  ['--advanced', advancedBatches],
  ['--nonlinear', nonlinearBatches],
  ['--analysis', analysisBatches],
  ['--geometry', geometryBatches],
  ['--expressions', expressionBatches],
  ['--variety', varietyBatches],
]) {
  if (!through(flag)) continue;
  history.push(build().map(({ batchCode, entries, collection, reused }) => ({
    batchCode,
    items: entries.map(({ row, itemCode, graphExpressions }, i) => prepare(row, i, itemCode, '2026-12-15', graphExpressions)),
    collection,
    collectionCodes: [...entries.map(entry => entry.itemCode), ...reused],
  })));
}
if (through('--focus')) {
  history.push(focusBatches().map(({ batchCode, entries }) => ({
    batchCode,
    items: entries.map(({ row, itemCode }, i) => prepare(row, i, itemCode, '2026-12-15')),
    collectionCodes: [],
  })));
}
const batches = history.at(-1);

const items = batches.flatMap(batch => batch.items);
const all = history.flat().flatMap(batch => batch.items);
const coverage = new Set(items.map(({ domain, satSkill, difficulty }) => JSON.stringify([domain, satSkill, difficulty])));
const plan = {
  '--focus': { batches: 4, size: 228, coverage: 28, label: 'focus', collectionSize: 0 },
  '--lines': { batches: 1, size: 12, coverage: 2, label: 'parallelLines' },
  '--algebra': { batches: 4, size: 45, coverage: 8, label: 'algebra' },
  '--advanced': { batches: 4, size: 54, coverage: 7, label: 'advanced' },
  '--nonlinear': { batches: 3, size: 42, coverage: 6, label: 'nonlinear' },
  '--analysis': { batches: 5, size: 54, coverage: 12, label: 'analysis' },
  '--geometry': { batches: 3, size: 39, coverage: 8, label: 'geometry' },
  '--expressions': { batches: 2, size: 30, coverage: 3, label: 'expressions' },
  '--variety': { batches: 6, size: 90, coverage: 15, label: 'variety' },
}[edition];
const expectedSize = through('--practice') ? 30 : 60;
const expectedCoverage = plan?.coverage ?? (edition === '--graphing' ? 30 : 57);
const invalidSize = plan
  ? items.length !== plan.size || batches.length !== plan.batches ||
    batches.some(b => b.collectionCodes.length !== (plan.collectionSize ?? 15) || new Set(b.collectionCodes).size !== (plan.collectionSize ?? 15))
  : batches.some(b => b.items.length !== expectedSize);
if (coverage.size !== expectedCoverage || new Set(all.map(item => item.contentHash)).size !== all.length ||
    new Set(all.map(item => item.itemCode)).size !== all.length || invalidSize) {
  throw new Error('Expected distinct items in complete batches covering each planned skill and difficulty');
}
console.log(JSON.stringify({ batches: batches.length, questions: items.length, coverage: coverage.size, multipleChoice: items.filter(item => item.options).length,
  [plan?.label ?? 'quadratics']: batches.reduce((sum, batch) => sum + batch.collectionCodes.length, 0) }));
if (!args.includes('--apply')) process.exit(0);

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY;
if (!url || !key) throw new Error('Run with --env-file=.env.local or provide the configured Supabase environment');
const client = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });
for (const { batchCode, items, collection, collectionCodes } of batches) {
  const { data, error } = await client.rpc('import_sat_bank_batch', { p_batch_code: batchCode, p_items: items });
  if (error) throw new Error(`${batchCode}: ${error.message}`);
  if (collectionCodes.length) {
    // Re-running a partial import finishes tagging its items and preserves existing collection memberships.
    const bank = () => client.from('sat_bank_items');
    // The most specific collection goes first so Quick lesson opens the right chapter.
    // Only replace a known membership list. Unexpected tags are left intact and fail verification.
    const focused = collection === 'Quadratics with unknown parameters';
    const memberships = focused ? [collection, 'Quadratics'] : [collection];
    for (const prior of focused ? ['{}', '{Quadratics}'] : ['{}']) {
      const { error: tagError } = await bank().update({ practice_collections: memberships })
        .in('item_code', collectionCodes).eq('state', 'published').eq('practice_collections', prior);
      if (tagError) throw new Error(tagError.message);
    }
    // Check returned arrays directly. A comma in a lesson title is part of the label.
    const { data: tagged, error: readError } = await bank().select('item_code,practice_collections')
      .in('item_code', collectionCodes).eq('state', 'published');
    if (readError) throw new Error(readError.message);
    const complete = tagged.filter(row => memberships.every(label => row.practice_collections.includes(label)));
    if (complete.length !== collectionCodes.length) throw new Error(`Incomplete collection: ${batchCode}`);
  }
  console.log(JSON.stringify({ batchCode, inserted: data, unchanged: items.length - data }));
}
