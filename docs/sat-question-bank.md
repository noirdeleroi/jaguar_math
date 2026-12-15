# SAT Math question bank

Teachers can open **Question Bank → Shared SAT Math** and add selected questions to an assignment draft. Each addition creates an independent question and key. The pilot uses original SAT-style questions with estimated difficulty.

The initial read-only audit on December 7, 2026 found 2,711 question rows, 703 distinct prompt/type/option signatures, 2,711 keys, and a primary Jaguar skill on each question. The signature count measures exact matches after whitespace and option-order normalization. It does not measure exercise families or verified provenance, so legacy rows stay in their existing libraries pending review.

## Validate and load the pilot

```powershell
node scripts/import-sat-bank.mjs
node --env-file=.env.local scripts/import-sat-bank.mjs --apply
```

The first command validates taxonomy, the Jaguar crosswalk, answer shape, mathematical rendering, distinct content, and 57 skill/difficulty combinations. The second uses the configured server credentials and requires the SAT bank migration. It sends one atomic batch of 60. Running it again returns zero inserts. An existing item code with changed content rejects the whole batch. Use a new immutable item code for a corrected version and retire the previous entry. Avoid deleting any published canonical item.

The seed contains 15 multiple-choice and 45 exact-decimal numeric items. It uses the existing assignment renderer and grading contract. Items needing external diagrams, fractions as direct numeric inputs, or multiple keyed numeric responses need additional rendering or grading support before import.

## Expanded practice bank

The December 9 expansion adds 1,140 original practice questions. Each of the 19 SAT topics gains six problem families, with ten versions per family and two families per difficulty level. The five existing quadratics questions and 120 tagged expansion questions form a 125-question collection within the 1,200-question bank.

```powershell
node scripts/import-sat-bank.mjs --expansion
node --env-file=.env.local scripts/import-sat-bank.mjs --expansion --apply
```

The importer validates all topics before writing. Each topic imports as one atomic batch of 60, and rerunning the command resumes an interrupted import using the same item codes. New practice sessions draw from the expanded bank. Opening an unfinished session or checking an answer appends newly published matching questions after the saved list. The current question stays in place, and earlier answers keep their scores. Completed sessions retain their original results.

## December 13 practice questions

The second expansion adds 570 original questions across 19 topics. Each topic gains one new problem family at each difficulty with ten versions per family. The 1,770 published questions include 175 in the quadratics collection. The student practice page also links to the math sections and solutions in College Board’s [official paper tests](https://satsuite.collegeboard.org/practice/practice-tests/paper). Those external questions have separate scoring and are excluded from Jaguar bank totals.

```powershell
node scripts/import-sat-bank.mjs --practice
node --env-file=.env.local scripts/import-sat-bank.mjs --practice --apply
```

The dry run checks the new questions against both earlier editions. Each topic uses a separate 30-item batch. Rerunning the import reuses the same IDs and completes any missing quadratics tags.

## Graphing calculator practice

The graphing edition adds 300 original questions across 10 topics. Its 30 problem families each have 10 versions. The bank now has 2,070 questions, including 245 in Quadratics. The 70 graphing questions about quadratics appear in both collections and count once in mixed practice.

Apply the graphing calculator migration before importing. The student view reads the graph inputs from each item's provenance. Keep only the expressions given in the prompt there. Solutions belong in the answer key.

```powershell
node scripts/import-sat-bank.mjs --graphing
node --env-file=.env.local scripts/import-sat-bank.mjs --graphing --apply
```

## Continue the collection

The teacher library links to the official Educator Question Bank. Official imports require permission evidence and a source URL in the batch payload, plus a verified administration date for released exam items. Record overlap with active practice tests and set their state to `reserved` so teachers cannot add them from the drill library. College Board describes the applicable use restrictions in its [school agreement](https://satsuite.collegeboard.org/k12-educators/educator-experience/student-data-privacy-agreement) and [copyright guidance](https://privacy.collegeboard.org/copyright-trademark/request-instructions).

Use a separate reviewed manifest for each subsequent import of up to 100 items. The service-only import RPC handles insertion and idempotency. It does not parse PDFs, collect assets, or review rights or mathematical correctness. Review those details before import. Keep raw files with their checksums and source references in private storage where permitted.

Track distinct approved items by SAT domain, skill, difficulty, and origin. The pilot provides one item per coverage cell and three extras. The first-release plan targets 20 per cell plus 60 additional items, so continue from the audited gaps rather than producing number-only variants to meet a count.
