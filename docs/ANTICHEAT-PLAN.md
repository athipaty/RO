# Sigilheart anti-cheat plan

Written 9 December 2026 (game v2.3.174). Target: steps 1–4 live before the Google Play launch on 9 January 2027.

## Where we are today

The game runs on the player's phone, and the server stores whatever save the phone sends. Some parts are
already safe, but the hero's save itself is not checked at all.

**Already protected (the server decides):**
- **Monster drops:** `sim.js` rolls the drops, so a cheater can't fake what a monster dropped.
- **Trades between two players:** `trade.js` holds both sides and keeps shop stock counts.
- **PvP hits:** `pvp.js` checks the attack speed, the reach, and caps the damage for the attacker's level.
- **Market purchases:** removing a listing is atomic, so two buyers can't get the same item.
- **Rate limits:** saves, chat, market and trade messages are all rate limited.

**Not protected:**
1. **The save:** `PUT /character` only checks that the save is the right shape and under the size limit. A
   cheater can send a save with any level, gold, stats, items or refine level, and it's accepted.
2. **The market:** `mkPost` lists any item the game says it is selling. The server never checks that the
   seller owns it, so a cheater can list made-up items and collect real gold from honest players.
3. **Buying on the market:** the buyer's gold is taken off on their own phone. The server never sees the
   buyer's gold.
4. **The leaderboards:** they read the saves, so a cheater can put themselves on top.
5. **EXP:** EXP is added on the phone. The server knows which monsters a player helped kill, but never
   compares that with the EXP in the save.

What a cheater would need: some skill to edit browser storage or the save request. That's easy for a determined
teen, so a few players will try it after launch.

## Progress

- **Step 1 (save checks): built in game v2.3.175**, running in **log mode**. `routes/embervale/savecheck.js` checks
  every save. Problems are written to the `ember_flags` collection and the server log, and nothing is refused yet.
  To start refusing impossible saves, set `EMBERVALE_SAVECHECK=enforce` on the server (`off` turns the checks off).
  The game handles a refused save (HTTP 422) by going back to the title, which loads the last good save.
  Not checked yet: skill points, and rare-item jumps.
- **Step 2 (market): built in game v2.3.175.** Listing, buying, cancelling and collecting all work on the hero
  saved on the server. Buying now needs an account.
- **Trades and player shops: built in game v2.3.177.** Both need an account. The game saves just before it confirms
  a trade, opens a shop or buys, and sends its slot. The server (`herobag.js`) checks the offer is in the saved hero
  and moves items and gold between the two saved heroes, all or nothing. A shop sale takes the buyer's saved gold
  first and gives it back if the seller no longer has the item.
- **Still open:** a player who changes their own save can still give themselves items (only the save checks stand in
  the way). The server would have to own the bag for that, which is a much bigger change.
- **Tests:** `savecheck-test.js`, `market-test.js` and `trade-test.js` in `tools/embervale-anticheat/` of the server
  repo (no database needed).
- **After an item change:** run `node tools/build.js && node tools/export-items.js` in the game repo, and copy
  `tools/embervale-items.json` to `routes/embervale/items.json` in the server repo. Otherwise new items are flagged
  as unknown.

## The plan, in order

### Step 1: check every save against the last one (most important, about 1 day)

When a save arrives, load the previous save of that slot and compare them. Reject the save (HTTP 409, keep the old
one) and log a warning if anything is impossible:

| Check | Rule (first version, loose on purpose) |
|---|---|
| Level | Never goes down (except a rebirth, which resets it with the reborn flag). Goes up by at most 3 per minute since the last save. |
| Job level | Same idea as level. |
| Stats | Spent stat points + unspent points must equal what that level (and rebirth) gives. |
| Skills | Skill points spent cannot be more than the job level gives. |
| Gold | Can rise by at most a level-based amount per minute (for example 20,000 + 2,000 × level). Market gold arrives through the purse, so it's added separately. |
| Refine | No item above +10. No refine level higher than the smith in reach can make. |
| Item ids | Every id must exist in the game's item list (export it with `world.json`). Unknown ids are rejected. |
| Stack sizes | Capped (for example 9,999 per stack). |
| Rare items | Count rare items (prisms, MVP cards, Rare and better gear). A jump of more than a few in one save is flagged, not rejected. |

- **Rejected:** a save that breaks a hard rule (unknown item, stats that don't add up, impossible level jump). The
  phone keeps playing, but the server keeps the last good save.
- **Flagged:** a save that's only unusual (a big gold or rare-item jump). It's saved, but written to a
  `EmberFlag` log that admins can read.

The game needs a small change too: when a save is rejected, it should load the server's save again and tell the
player the save was refused, instead of retrying the same save over and over.

### Step 2: the market only sells what the seller really has (about half a day)

- **Listing:** `mkPost` removes the item from the seller's **saved** inventory or storage on the server, in the
  same database write as creating the listing. If the item isn't there, the listing fails.
- **Cancelling:** `mkCancel` puts the item back into the saved storage.
- **Buying:** `mkBuy` checks the buyer's **saved** gold and takes the gold off on the server.
- **Claiming the purse:** `mkClaim` adds the gold to the saved character on the server, not on the phone.

This needs the phone to save just before a market action, so the server's copy is up to date. The market panel
can do that.

### Step 3: leaderboards ignore flagged heroes (about 2 hours)

- A hero with a recent flag or a rejected save is hidden from the leaderboards until an admin clears them.
- Admins get a "Flags" list in the existing moderation panel (`mod.js`): the hero, what was strange, and a
  button to clear, roll back to the last good save, or ban.

### Step 4: EXP and kills from the server (about 1 day)

- `sim.js` already knows who helped kill each monster. Keep a running total per account: the EXP and kills the
  server saw today.
- At save time, the EXP gained since the last save must be roughly what the server saw: allow up to about 1.5× for
  the rested, blessing and event bonuses, and add party-shared EXP. Anything far above that is flagged.
- **Solo or offline play** (no server connection): the save is checked with the looser per-minute limits from
  step 1 only.

### Step 5: later, after launch

- **Speed and teleport checks:** the server already gets every player's position. Flag anyone moving faster
  than the fastest mount between two updates.
- **Simple bot signs:** the same route for hours, perfect timing, no pauses. Flag these for a human to look at.
  Never auto-ban.
- **Move the big rewards to the server:** quest rewards, boss rewards and the daily gift, so the phone asks and
  the server gives.

## What we will not do

- **Hide or scramble the game code:** it only slows down a cheater for a day, and it makes our own bug-hunting harder.
- **Ban automatically:** every ban goes through an admin. Rejecting a bad save is automatic, but that only
  protects the save; it doesn't punish anyone.
- **Read anything from the player's phone beyond the game itself.**

## Risks and how to keep honest players safe

- **A good save is wrongly rejected:** start every limit loose. Log near misses for two weeks before tightening.
  Add an admin "trust this save" button.
- **Old saves from before the checks:** the first save after the update is accepted as the new starting point,
  with only the item-id and stack checks.
- **Saving more than one device at once:** the existing save rate limit and the "last save wins" rule stay. The
  checks compare against the stored save, so two phones can't add up to more than the limits.

## Order of work and testing

1. Export the item list and the level tables with `world.json` (game side, `tools/export-world.js`).
2. Step 1 on the server, plus game-side handling of a refused save. Test with a local server (`EMBER_SERVER`)
   and hand-edited saves: a level jump, extra gold, a made-up item id and stats that don't add up must all be
   refused, while normal play, a rebirth and a stat reset must pass.
3. Step 2 (market), then step 3 (leaderboards and the admin Flags list), then step 4.
4. Run with logging only for a week before the launch, then switch rejection on.
