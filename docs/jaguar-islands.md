# Jaguar Islands · First release plan

**First release** · Open **My Island** from the dashboard, Café, student menu or the one-time “You have an island now!” notification. Each eligible student's first visit to the updated student app provisions an island and its inbox entry together. Students in an exam wait until they are eligible. Choose a name and companion, then use **Build**, **Care**, **Shop** or **Boat**. Review reported layouts from **Teacher dashboard → Review island reports**.

### Implementation and verification

The roadmap below records the original targets. The first implementation fixes the home and dock path, supports tap or keyboard placement, zoom, horizontal flipping, storage and undo, and uses a paginated ferry list. A shared island's short code distinguishes duplicate names. Owners can preview the visitor view. The setup includes the first watering and feeding. Companion movement and harvesting use simple animations and a basket counter. Reach the island from Today by pausing practice.

The server tracks the last successful feeding and watering dates and a monotonically increasing revision. Writes require the current date and revision. Retrying a completed write returns a stale-state error and prompts a reload. It cannot spend twice. The SQL migration is [Jaguar Islands](../supabase/migrations/20261227000000_jaguar_islands.sql). The first version has no separate rollout switch.

Run `npm test` for placement and growth tests. For [integration tests](../tests/islands.e2e.mjs), set `RUN_ISLAND_E2E=1` and run `node --env-file=.env.local tests/islands.e2e.mjs`. The test creates two disposable students and briefly shares one test island, then deletes both accounts. Set `PLAYWRIGHT_MODULE` to an installed Playwright index.mjs and `ISLAND_QA_BASE` to the built app URL for the browser test. Optional `ISLAND_TEST_ROLLOVER=1` requires a Supabase management token and moves only the disposable owner's two care dates back 30 days.

**Goal** · Give every student a little world they can shape over a school year. A short math session should pay for today’s care and leave something to save toward the next project. Measure whether students practice on more days and maintain accuracy.

## Decisions

| Agreed for launch | What students experience |
| --- | --- |
| One island per student | The same island follows a student across classes, devices and terms. |
| Building and ownership | Students can buy, place, move and store objects, grow plants and raise animals. |
| Daily care | **Water all** costs 1 Aura. **Feed all** costs 1 Aura. Each is independent and available once per school day. |
| Missed days | Growth waits. Students keep every item and every day of progress. There is no debt or catch-up fee. |
| Visits | Every signed-in Jaguar Math student can explore any shared island, including those outside their classes. Owners can keep an island private. Visitors can only look around. |

The details below are proposed defaults for a pilot. In particular, start private, offer sharing during setup and keep the toggle available at the dock. The sharing prompt should say “All signed-in Jaguar Math students can visit, including students outside your class.”

## A student's first week

| Moment | Student action | Visible result |
| --- | --- | --- |
| First visit | Open **My Island**, choose a companion and a preset island name, then place the tent and a flower bed. | The student's avatar arrives at the dock. The companion trots over. The island is saved, even with a zero balance. |
| First care | Try both actions free once during setup. | The companion eats, the first sprouts appear and the next milestone is shown. This uses today's two care actions. |
| Second care day | Solve five distinct eligible questions correctly, then water and feed. | Starting at zero, earn 5 Aura, spend 2 and keep 3. The first sunflower opens and attracts a butterfly. |
| Third care day | Feed the companion again and rearrange the garden. | The companion learns to follow the avatar. Moving the garden preserves growth. |
| First building project | Save 20 Aura and upgrade the tent to a cabin. | The roof and doorway change. A visitor can see the finished cabin the next time they open the island. |

Show a small **My Island** card on the student dashboard with the next change, such as “One more watering until your sunflower blooms.” **Practice** opens Today. Offer a way back after a question or session without losing practice progress. Once care is done, show the result and let the student leave. Keep building, exploring and visiting free.

## Island and controls

Start with a 16 × 16 tile island in the Café's pixel-art style. Surround the buildable ground with a beach, animated water and a fixed dock. Use the student's existing avatar. Let animals wander, plants change shape as they grow and butterflies visit flowering gardens. Reuse the Café's time of day for lighting.

| Mode | Core controls |
| --- | --- |
| Explore | Tap a destination or use arrow keys to walk. Inspect a plant or animal to see its next milestone. Keep **Care**, **Build**, **Shop** and **Boat** within reach. |
| Build | Pick an owned item, preview its footprint, rotate supported items, then place or cancel. Offer tap-to-place alongside dragging. Undo unsaved edits, save the layout or discard the draft. |
| Shop | Show price, footprint and remaining Aura before confirmation. Purchases go to storage. A full island never loses an item. |
| Boat | Browse shared islands, switch visibility or return home. Use a paginated list alongside the map so every shared island is reachable on a phone. |
| Visit | Walk, inspect visible species and structures, switch islands or go home. Show a persistent **Visiting** label. No owner actions, messages, gifts, reactions or live presence. |

Keep the dock, arrival tile and route to the home entrance clear. Reject overlap, off-grid placement and placement on water. Allow paths beneath walkers. Moving and storing are free. Animal homes act as anchors for wandering animals. Storage preserves progress and pauses care for stored items.

Use large touch targets, visible keyboard focus, text alongside status colors, reduced motion and a list of placed items for students who prefer selecting by name. Keep the island playable in portrait orientation without requiring pinch zoom.

## Launch catalog and progression

**Free starter kit** · A dock and boat, tent, one chosen animal, one apple sapling, three sunflower seeds and ten path tiles. Provide a suggested layout and let students change it immediately. Use curated names for pets and islands.

| Content target | Starting prices | Progress |
| --- | --- | --- |
| Five companions · puppy, kitten, bunny, turtle, fox | First choice free, then 10–20 Aura | Baby at adoption, follows at 3 feeds, learns a species-specific trick at 7, adult at 14. |
| Eight plants · sunflower, carrot, strawberry, tomato, bamboo, apple, coconut, cherry blossom | 1–3 Aura per seed, 5–10 per tree | First bloom or harvest at 2, 2, 3, 3, 4, 5, 7 and 7 waterings respectively. Show the target before purchase. |
| Around 25 decorations · paths, fences, benches, lanterns, planters, ponds and garden furniture | 2–5 Aura for basics, 5–15 for larger pieces | Permanent items. A pond attracts frogs and a flowering bed attracts butterflies. |
| Home and structures | Cabin upgrade 20 Aura, cottage upgrade 40, greenhouse 50 | Upgrade in place using a fixed home footprint. Preview any separate building before purchase. |

Mature crops can be harvested for a cosmetic basket display and start a new growth cycle. Trees keep their mature form between fruit cycles. Flowers stay planted. Animal friendship keeps counting after adulthood. Never convert harvests, visits or care into Aura. Keep the first version free of additional currencies, trading and paid speedups.

**Balance check** · Five eligible correct answers per school day leave 3 Aura after both actions. Seven such paid care days fund a cabin. Two answers cover care even on a large island. A student with only 1 Aura can pick either action and finish the other later. Saved Aura works. Show a link to practice when short and never spend automatically.

## Daily rules and privacy

- Use the server's Bogotá date, the same boundary as practice credit. Count successful care days per item. Never infer progress from elapsed time. Watering alone advances plants and feeding alone advances animals.
- Show the affected items before spending. Disable an action when no placed item benefits. Items placed after today's action join tomorrow. Moving, storing and re-placing must never grant extra progress or clear a daily receipt.
- Offer both free actions together on first setup, recorded exactly once. Show the regular price before the tutorial. On a return after any absence, show the next attainable milestone. No loss, warnings about suffering, public streaks or overdue reminders.
- Show only a curated island name, the owner's dressed avatar, visible scenery, placed objects and appearance stages to visitors. Exclude real names, class, contact details, grades, balance, inventory, timestamps, last activity and care history. Use an opaque island ID and a small visual emblem to distinguish duplicate names.
- Check student eligibility and sharing on the server for every listing and visit. Never require shared class membership. A private island disappears from discovery and old links stop working. Recheck open visits on focus and at least every 30 seconds. Clear the scene on denial or failed revalidation. Keep private responses out of shared caches.
- Let the owner preview exactly what visitors see. Provide a way to report inappropriate layouts to staff using a preset reason. Staff can hide a reported island from discovery and direct visits without deleting its contents. Reuse the existing exam restrictions for the student currently playing.

## Delivery sequence

Each milestone is an internal checkpoint. Students receive the combined release after all checks pass.

| Order | Work | Exit check |
| --- | --- | --- |
| 1. Playable scene | Prototype one island, an avatar, a moving companion, one crop and a movable tent with local sample data. Try a CSS tile grid and sprite layers before adding a game engine. | On a phone and laptop, a student can walk, place, cancel and identify the next growth step without coaching. |
| 2. Ownership and building | Add student entry points, persistent starter setup, inventory, placement validation, layout revisions and home upgrades. | Reload on another device. The same layout appears. Concurrent onboarding creates one kit and an outdated save cannot overwrite newer edits. |
| 3. Shop and care | Integrate shared Aura spending, care receipts, growth stages, catalog art and practice return. | One charge and one growth step survive double taps, retries and two tabs. The balance matches Café and the avatar shop. |
| 4. Visiting | Add the boat, discovery, visitor view, privacy controls and reporting. | A student from another class can visit a shared island. Hiding it prevents direct access and ends open visits on recheck. |
| 5. Pilot and rollout | Finish accessibility checks, migration verification, classroom trial and production smoke tests. | No unresolved balance, data-loss, privacy or exam-access failures. Students can explain the price and the audience before confirming. |

### Implementation notes

- Add the proposed `/student/island` page beneath the [student layout](../app/student/layout.tsx). Link from the [dashboard](../app/student/student-dashboard.tsx) and [student navigation](../app/student/cafe-header.tsx). Load scene code and art only for island routes. Reuse [AvatarSprite](../app/student/avatar/character.tsx), [Café lighting](../app/student/cafe/time.ts) and the [Aura provider](../app/student/aura.tsx).
- Store an island per student with visibility and a layout revision. Keep catalog prices, footprints and growth rules server-controlled. Track each owned item's permanent identity, position or storage state, rotation and care count. Store care receipts keyed by island, Bogotá day and action. Keep reports and moderation decisions separate.
- Give every purchase and care request a unique ID scoped to the owner. Reuse it on retry, even across midnight. Return a completed request's receipt without charging again. If a new care request refers to yesterday's screen, refresh the day and ask the student to confirm today's action.
- Derive the acting student from the signed-in session. Restrict direct table access. Validate ownership, placement, eligibility and prices server-side. Separate the owner's full response from the visitor's allowed fields. Use the [exam eligibility logic](../supabase/migrations/20261215110000_math_battle_exam_access.sql) without exposing a service credential to the browser.
- Follow the [avatar shop's wallet lock](../supabase/migrations/20261215040000_avatar_shop.sql). Lock in a consistent order, check receipts and [spendable Aura](../supabase/migrations/20261216010000_practice_aura_balance.sql), then commit the debit, receipt and item updates in one transaction. Refresh the wallet afterward. Use [credited solves](../supabase/migrations/20261215000000_practice_progress.sql) for earnings. The existing daily question count includes attempts and cannot stand in for Aura earned today.
- Save only the layout edits in a build draft. A stale edit must never revert care or purchases. On a lost connection, keep the draft and reconcile with the server before retrying a charge. A growth timer or nightly job is unnecessary.

## Release checklist

- [ ] Test first setup at zero Aura, a single paid action, both actions, an empty category, stored items, harvesting, all growth thresholds, Bogotá midnight, a weekend away and a month away.
- [ ] Test duplicate requests, concurrent Café and island spending with a low balance, failed saves, stale layouts, blocked entrances and a retry across midnight after a lost response. Check that no operation duplicates items, consumes tomorrow's care or produces a negative balance.
- [ ] Use separate test accounts for the owner, a classmate and a student outside the class. Verify public-to-students and private modes, direct URLs, visitor response fields, denied writes, signed-out access, staff hiding and exam restrictions. Verify that the owner can still play privately.
- [ ] Run the existing tests, lint and production build plus island-specific database and browser tests. Cover touch, keyboard, small screens and reduced motion. Verify the dashboard, Today, Café and avatar shop still work.
- [ ] Before releasing dependent code, compare local and linked Supabase migration histories, apply pending migrations and confirm they match. Verify the deployed commit, signed-in island route, care, sharing and privacy using test accounts. Keep a switch to disable island access while preserving all balances and saves.

**Pilot** · Observe 4–6 volunteers using both phones and laptops. Ask them to place a garden, predict the cost of care, show who can visit and make their island private. Then compare two school weeks with the preceding two comparable weeks. Review practice days per student, distinct correct solves, first-attempt accuracy and the share of students who run short of Aura. Use aggregate results and student feedback. If visits increase while practice stays flat, improve the path back to Today before adding more collectibles.

**Later releases** · Expeditions tied to fresh practice, a discovery book, expanded land, fishing, seasonal themes, house interiors and companions in the Café. Revisit each after the pilot. Keep visits view-only unless the scope changes.

## Design references

[Hay Day](https://support.supercell.com/hay-day/en/articles/farm-animals.html) inspired habitat-based wildlife. [Animal Crossing's dream islands](https://www.nintendo.com/en-gb/Support/Purchases-Subscriptions/Games/How-to-Upload-Your-Island-to-the-Library-of-Dreams-Animal-Crossing-New-Horizons--1821307.html) informed read-only visits. [Finch](https://finchcare.com/about-finch) connects everyday tasks with companion growth. A [review of educational gamification](https://link.springer.com/article/10.1007/s11423-023-10337-7) supports measuring motivation and learning separately.
