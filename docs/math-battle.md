# Math Battle · Computer and classmates

Open [Math Battle](https://jaguar-math.vercel.app/student/math-battle) from the dashboard or Café Jaguar. A student can still [try one unscored example per level](https://jaguar-math.vercel.app/student/math-battle?preview=1) and use the [classroom trial script](math-battle-phase-0.md).

## Computer matches

Students choose a level and a rival independently. Churro gets two correct, Luna three and Jade Dragon four. The server shuffles their results before the first round. Each player starts at 100 HP. When exactly one player is correct, the other loses 20 HP. Every match lasts five rounds, and equal scores draw. Finishing faster gives no advantage.

All levels are open. The first match defaults to Basics against Churro with no timer. Optional round limits are 30, 45, 90, 120 and 150 seconds respectively. Pause saves remaining time. Reloading alone leaves the clock running. Pausing also gives the student the option to discard the unfinished match. A submitted answer is final. Hints can help win a round, and revealing a solution skips that question.

Every level has ten linear-equation question families with ten variants each. Rematches prefer the least recently seen families and variants. The server uses a dedicated question generator independent of assessment and practice records. Levels 3–5 include Jaguar Grapher. Numeric responses accept signed integers, decimal equivalents and fractions. Every current numeric key is an integer.

## Live classmate duels

Open [Classmates](https://jaguar-math.vercel.app/student/math-battle?live=1) on two signed-in student devices. Both students must share a class and select **Available for battle**. Students taking an exam cannot play. The lobby shows the student's saved avatar and only lists classmates who are available. An inactive tab drops off the list after about 15 seconds.

1. Choose any level from 1 to 5 and optionally add the round timer. Select **Challenge** beside a classmate.
2. The other student can accept, decline or suggest a different level. Both students share the original 60-second invitation window. A counterproposal needs the other student's acceptance.
3. Both select **I’m ready**. A countdown starts each of five shared questions. The order of answer choices differs between players. There are no hints or speed bonuses. The same HP rules and level timers apply as in computer matches.
4. Lock in an answer. Each student sees the solution, explanation and round outcome only after both answers are locked or the timer expires. Each sees only their own submitted value. Both select **Next round** to continue.
5. Review the result, send one preset reaction or request a rematch. Both must agree before a new match starts. Completed duels remain in **Recent battles** even if the other student exits.

Keep the tab visible during play. Reloading reopens the current duel. After ten seconds of inactivity during a round or review, each student gets one 30-second reconnect window per match. Leaving early or failing to reconnect ends the duel without recording a result.

## Private progress

Students can review their eight most recent completed matches. Suggestions use the most recent level played and look back over up to 50 completed matches in 30 days. Require ten distinct independent responses across at least two matches and five families. Skip hints, reveals, expired rounds and incomplete matches. Suggest one level higher at eight or more correct, one lower at four or fewer, or staying at the same level otherwise. Keep suggestions between 1 and 5. The rival's score never enters the calculation.

Computer matches and classmate duels share a private history. Battle data stays separate from grades, practice readiness, streak rewards and Aura. The existing dashboard still counts ordinary visits. There is no public ranking.

## Verification

Run the unit suite with `npm test`. The browser test described in [Phase 0](math-battle-phase-0.md) now also checks both entry points, a timed five-round match, access restrictions, stale tabs, resume after reload, review, rematching and discarding a paused match. Use a temporary account only. The service-side table contains unrevealed questions, so browser clients must never read it directly.

For duels, start the production build at `http://127.0.0.1:3817`. Set `RUN_DUEL_E2E=1` and `PLAYWRIGHT_MODULE` to the absolute path to Playwright's index.mjs. Run `node --env-file=.env.local tests/math-duel.e2e.mjs` with Chrome installed. The test uses the configured Supabase project and creates a temporary class and three temporary accounts. It verifies class isolation, level negotiation, private answers, reloading, simultaneous submissions, history and a mutual rematch, then removes its fixtures.
