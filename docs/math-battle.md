# Math Battle · Computer pilot

Open [Math Battle](https://jaguar-math.vercel.app/student/math-battle) from the dashboard or Café Jaguar. A student can still [try one unscored example per level](https://jaguar-math.vercel.app/student/math-battle?preview=1) and use the [classroom trial script](math-battle-phase-0.md).

## Match rules

Students choose a level and a rival independently. Churro gets two correct, Luna three and Jade Dragon four. The server shuffles their results before the first round. Each player starts at 100 HP. When exactly one player is correct, the other loses 20 HP. Every match lasts five rounds, and equal scores draw. Finishing faster gives no advantage.

All levels are open. The first match defaults to Basics against Churro with no timer. Optional round limits are 30, 45, 90, 120 and 150 seconds respectively. Pause saves remaining time. Reloading alone leaves the clock running. Pausing also gives the student the option to discard the unfinished match. A submitted answer is final. Hints can help win a round, and revealing a solution skips that question.

Every level has ten linear-equation question families with ten variants each. Rematches prefer the least recently seen families and variants. The server uses a dedicated question generator independent of assessment and practice records. Levels 3–5 include Jaguar Grapher. Numeric responses accept signed integers, decimal equivalents and fractions. Every current numeric key is an integer.

## Private progress

Students can review their eight most recent completed matches. Suggestions use the most recent level played and look back over up to 50 completed matches in 30 days. Require ten distinct independent responses across at least two matches and five families. Skip hints, reveals, expired rounds and incomplete matches. Suggest one level higher at eight or more correct, one lower at four or fewer, or staying at the same level otherwise. Keep suggestions between 1 and 5. The rival's score never enters the calculation.

Battle data stays separate from grades, practice readiness, streak rewards and Aura. The existing dashboard still counts ordinary visits. There is no multiplayer or public ranking in this pilot.

## Verification

Run the unit suite with `npm test`. The browser test described in [Phase 0](math-battle-phase-0.md) now also checks both entry points, a timed five-round match, access restrictions, stale tabs, resume after reload, review, rematching and discarding a paused match. Use a temporary account only. The service-side table contains unrevealed questions, so browser clients must never read it directly.
