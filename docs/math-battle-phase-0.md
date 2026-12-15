# Math Battle · Phase 0

Open the [student preview](https://jaguar-math.vercel.app/student/math-battle) with a student account. Share the link only with pilot participants. The preview has no dashboard or café entry yet. The usual student layout still handles presence and daily visits.

## What to try

Choose any of five levels in linear equations. Each has a single independent example. The preview starts on Basics and uses the student's saved character, equipped items, pet and daily crown. The capybara is a demonstration opponent with a fixed response per example. Each level starts at 100 HP. If exactly one player is correct, the other loses 20 HP. Otherwise neither loses HP.

| Level | Check | Key | CPU |
| --- | --- | --- | --- |
| Math Words | Interpret “coefficient” | The number multiplying x | Miss |
| Basics | Undo subtraction | 12 | Correct |
| SAT Foundations | Solve, then evaluate 2x | 14 | Miss |
| SAT Standard | Compare fixed fees and rates | 8 visits | Correct |
| SAT Challenge | Identify a contradiction | k = 5 | Miss |

The samples are original, untimed and separate from the SAT practice bank. They do not create practice records, scores, recommendations or awards. The client can see the example answers. Never use these samples as graded evidence. A five-round match, computer strategies and live opponents belong to later phases.

## Content audit · December 15, 2026

Read-only inventory of the linked bank, filtered to the exact SAT skill “Linear equations in one variable”. All 136 rows were published originals. The 120 variants from the three December 9 and 13 expansions are a subset. Four December 7 items and twelve December 15 objective items account for the difference. No direct assignment question or assignment copy linked through sat_bank_source_id matched these originals during this check. This cannot detect manual re-entry. Recheck availability, mock reservations and permissions before any match selection.

| Battle band | Practice difficulty | Multiple choice | Numeric | Families with 2+ variants | Single items | New families needed |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Words | New | 0 | 0 | 0 | 0 | 10 |
| Basics | New | 0 | 0 | 0 | 0 | 10 |
| SAT Foundations | 2 | 52 | 1 | 8 | 1 | 2 |
| SAT Standard | 3 | 0 | 42 | 4 | 2 | 6 |
| SAT Challenge | 4 | 0 | 41 | 4 | 1 | 6 |

Count families by stripping the final two-digit variant suffix from expansion IDs. Preserve three-digit pilot IDs as single items. Treat counts as an upper bound on distinct teaching approaches. The last column assumes every multi-variant family passes review and leaves singletons out until another version exists. Ten reviewed families per level allow two five-round matches without repeating a template. The current gap is 34 families with at least two examples each, or 30 new families plus companions for all four singletons.

### Decisions for Phase 1

- Keep all levels open and recommendations private. Numeric entry must work from launch. Every current Standard and Challenge item in this audit requires it.
- Review graph-dependent items with the calculator available. The 30 graphing variants cover finding a zero, comparing two expressions and evaluating a related expression. Flag them separately if the first match lacks a graphing tool.
- Distinguish direct vocabulary from algebra recognition. The December 15 identity and contradiction tasks already require reasoning. Keep them in SAT Foundations pending teacher review.
- Review the two related-expression families for duplicate reasoning. Add misconception-based choices for some higher-level items, including solving for x instead of 2x and confusing no solution with an identity.
- Check the actual prompts, answer equivalence, distractors and timing before admitting each family. Select and grade real questions on the server. Keep answer keys private until reveal.

## Student trial · pending observation

Run individually with 4–6 volunteers across different confidence levels, including a student who finds English math terms difficult. Include a phone and a laptop. Allow about 8 minutes per person. Do not show the table of answers or coach the first attempt.

1. Ask “Which level would you choose for practice today?” Observe whether the student locates the selector, understands its labels and recognizes their avatar.
2. Let the student play the chosen sample. Ask them to predict the HP change before revealing another answer. Ask what happens if both players get it right.
3. Try the remaining levels, including one numeric submission by keyboard. Observe legibility, accidental submissions, switching levels and whether the explanation helps. Offer scratch paper.
4. Ask which level they would play next, what felt confusing and whether they expected an answer to affect their grade. Record only anonymous observations.

| Participant code | Device | First choice | Switched unaided? | Explained HP? | Hardest wording or input issue | Next choice |
| --- | --- | --- | --- | --- | --- | --- |
| | | | | | | |

Proceed to a scored prototype when students across the group can choose a level, submit and explain an unmatched correct answer and a tie without coaching. Fix recurring confusion, clipping or avatar mismatches and retest. This is an interface check. Five sample questions cannot establish SAT readiness or calibrate difficulty.

## Repeatable engineering checks

Run `npm test`, `npm run lint` and `npm run build`. For the browser check, start the built app on 127.0.0.1 port 3817. Set `RUN_BATTLE_E2E=1` and `PLAYWRIGHT_MODULE` to the installed Playwright index.mjs path. Run `node --env-file=.env.local tests/math-battle.e2e.mjs`. The test uses a temporary student with a saved outfit, simulates crown and gift responses in the browser, and removes the student afterward. Set `BATTLE_PRODUCTION=1` to verify the deployed route. Optionally set `BATTLE_SHOTS` to an output directory outside source control.
