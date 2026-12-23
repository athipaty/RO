# Handoff: where the work stands (2026-12-21)

Read this first if you are a new Claude session picking up this project. It covers the ongoing job (normal monsters get 3D bodies), how to preview and test it, how to ship it, and the owner's standing rules.

## The project

- **Sigilheart** is an original browser MMO.
- **Game repo:** `athipaty/RO`, live at https://ro-six-bay.vercel.app.
  - Vercel builds it with `node tools/build.js`, which packs the scripts listed in index.html into `dist/assets/game-<hash>.js`.
  - Run `node tools/build.js` after every edit and commit `dist/` with the change.
- **Server repo:** `athipaty/center-kitchen-backend`. The game is the Render service `embervale-server` (a second service, `center-kitchen-backend`, is the Center Kitchen app). No auto-deploy: press Manual Deploy on `embervale-server`. The GitHub workflow `render-deploy.yml` deploys only the Center Kitchen app. It holds the world bots in `routes/embervale/worldbots.js`.
- **Version:** `VERSION` is on line 3 of `js/data.js`. Bump it for each release: `sed -i "3s/2.3.603/2.3.604/" js/data.js`. Also add 1-3 short lines for players (Thai and English) at the top of `WHATSNEW` just below it: the update button and the chat show them. Strict JSON; plain words; no secrets, nothing about the hidden command.
- **Shared main branch:** another session may also push to RO main. Always `git pull origin main` before you start.

## Rules the owner gave (keep them)

**Shipping and git**
- **Never push RO without the owner's OK** (they answer "ok", "push" or "yes"). Pushing RO to main makes it live. Commit locally, show previews, then ask once in a short final paragraph.
- **Server:** pushing to a work branch is fine. Deploying to Render or pushing to the server's main needs an explicit OK.
- **Never force-push.**

**Previews and art**
- **Show before/after first:** before asking to push, show the owner a NOW vs NEW image and a short video. They want details done carefully, exactly as asked.
- **Look only:** "stronger / heavier / more effect" means looks only. Never change damage, HP, speed or other numbers without an OK.
- **Original work only:** animations, sounds and effects must be original. Don't copy other games' logos or branding.

**Secrets and privacy**
- **Hidden command:** the game has one hidden chat command, kept in the code only as a hash. Never write it out or explain it anywhere in the game, and don't spell it out in docs either.
- **Keys and secret values:** never put secrets or API keys in chat or code. Don't read or list Render environment variable values (ntfy topic, EMBER_BOTS, admins and so on). Setting values without reading them is fine.
- **Private data:** the owner's email is private.
- **Translation:** don't use the Anthropic API for translation.

**Test safety**
- **Block the network in test scripts:** test sockets must never connect to the live server. Scripts using `tests/helpers` `player()` run with `NO_WEB=1` and `server:'http://127.0.0.1:9'`.

**Talking to the owner**
- **Style:** plain, friendly English. The owner writes short messages ("Ok" means go ahead with the proposed next step).

## Owner's notes for later

- **Redo the head equipment (hats) in the job-headpiece style (noted 2026-12-22):** the owner likes how the job headpieces in `js/jobhead.js` sit on the head: drawn in the new art's style, sized to the head and covering the hair properly. The current head equipment (`drawHat` in `js/render.js`, drawn through `hero2Hat` at a 1.35 scale) looks stuck on, not fitted. Later the owner wants to redraw the head equipment the same way. Started in v2.3.650 (js/hatfit2.js, 8 hats); v2.3.651 Ribbon Bow and Imp Horns; v2.3.652 Leaf Sprout and Lupe Ears; v2.3.653 Thorn Crown; v2.3.654 the last 26 (js/hatfit3.js). Done: all 65 head items fit.
- **Job headpieces:** archers (642) and swordsmen (643) are drawn but switched OFF (owner, 2026-12-22: "don't push any head gear, we focus on the outfit"). Turn on with window.JOBHEAD_ON only when the owner says. Outfits now go one group at a time with a before/after sheet: mages (644), priests (645), shadows (646) and smiths (647) done in js/jobbody.js. Archers and swordsmen outfits done too (648). Every job now has one.

## The ongoing job: 3D bodies for normal monsters

**Where things live**
- `js/mob3d.js` holds `MOB3D[id]` entries. `drawMob3d()` picks the drawer:
  - `B.bug` → `drawBug3d` in `js/beast3d.js`
  - `B.shag` → `drawYeti3d`
  - `B.rig` → `drawMount3d` (the dog, stag and drake rigs)
- Set `window.MOB3D_OFF=true` to get the old 2D look.
- `m3bBug(kind,L,opts)` (in `js/mob3d.js`) builds an entry for `drawBug3d`.

**The drawBug3d kinds (in `js/beast3d.js`)**
- **Bugs:** beetle, mantis, scorpion, spider, crab, worm
- **Plant and blob shapes:** shroom, blob, cactus, snowman, frog
- **rodent:** round furry body (v2.3.598)
- **bird:** wings that beat and glide, tail fan; bats use `bat:true` (v2.3.599)
- **sprite:** walking vegetable with stick legs, twig arms and a face (v2.3.600)
- **golem:** chunky boulder body with stomping legs and boulder fists. Options: core, cracks, moss, crystals, barnacles, vines, smoke (v2.3.602)

**Shared helpers**
- r3Ell, r3Chain, r3Petal, r3Poly
- b3dFace: the cartoon face

**Done and live (up to v2.3.603)**

| Group | Version |
|---|---|
| Dogs, stags, drakes, small animals | earlier |
| Bugs, spiders, crabs, worms, mushrooms, blobs, cactus, snowman, frogs | 590–596 |
| Rodents: vole, rats, otter, thistlehog | 598 |
| Birds and bats: cavebat, emberbat, saltwing, cragkestrel, canyonvulture, seagull, hollowowl, thunderhawk, gallowsraven | 599 |
| Leaf sprites: turnip, briarling, sheafling, reedling, apple, kelpling, pinecone | 600 |
| Ranks list: gold amounts lined up in a column | 601 |
| Stone golems: ash, mire, pebblet, obsidian, thornstone, cragling, clay, quarry, shardling, meteor, barnacle brute | 602 |
| Furry ones on the shaggy Frost Matron body (smaller, no ice or crown): ridgebruin, howlerape, frostyeti, peakgiant | 603 |
| Ash, Obsidian and Meteor golems made clearly different (fire-headed ash heap; tall glass golem with blade hands; round cratered rock with circling stars) | 604 |
| Knights rebuilt on a new `knight` kind (drawBug3d), each different: stonesentry = living statue (spear, round shield, moss, stiff walk); barrowknight = undead (ribs, blue ghost-fire, torn cape, drags a great sword); drownedknight = sea-rotted (seaweed, barnacles, coral, crab, trident, drips) | 605 |
| Odd ones: emberhusker (knight, glowing ember ribs and hands), cavetroll (knight, round, mushrooms, club), barkling (sprite, leafy crown), driftgolem (knight, driftwood planks, green core), starshard (new `crystal` kind), coralguard (blob, coral, shell shield). Magma Elemental and Pyre Titan were tried and kept 2D (pumpkin-like; too like the Ash Golem) | 606 |
| Six robed ghosts on the robed body (B.robe → drawRobe3d, helper m3Robe): deepshade, flamewraith, ashrevenant (hat, lantern), ashwraith (ember cracks, smoke), barrowshade (skull face, skull staff), bogwight (weeds, green-orb staff). The other ~20 wisps stay 2D on purpose: they float, are mostly glow/effects, and their 2D art is already varied | 607 |

| Skeletons on a new `skel` kind (drawBug3d): bonearcher (hooded cloak, longbow, quiver; draws an arrow to attack), bonewarden (leather cap, tall violet shield, spear with a red tassel), The owner asked to continue the 3D work on 2026-12-21. moltenknight was tried on it too (lava armour, burning head, flaming sword) and kept 2D: thinner and egg-headed next to its 2D art; its entry is left commented out in mob3d.js | 608 |

| 3D outlines thinner (610: the 3D bosses too, via drawBoss3d): while a 3D monster is drawn, dark outline strokes are drawn at `window.M3_OLW` (0.45) of their width; coloured detail lines keep theirs (end of js/mob3d.js) | 609 |
| 3D imps: emberimp, iceimp, hellimp (`imp` kind in drawBug3d: hovering, bat wings, whip tail, big horned head) | 611 |
| Desktop camera Normal zoomed out a bit: DESK_CAM.normal 800x450 -> 900x506 (js/desktopui.js); phones unchanged | 612 |
| Travel map: squares spaced further apart, and each now sits exactly where its roads meet (the CSS scale had shifted them ~40 px off); roads have a dark edge. js/waymap.js, waymap2.js, worldmap3.js | 613 |
| Auto-hunt Focus: a 🎯 choice on the Auto card picks which monsters of this area to hit first (P.autoFocus per zone, saved); a monster hitting you is fought back first; none picked near = nearest as before. js/autofocus.js | 614 |
| Chat tabs: Whisper tab whispers to the last person; Party/Guild/Room tab while not in one sends nothing public (note in that tab, text kept); box hint says where it goes. js/chattabs.js | 614 |
| Easier chat: quick lines above the box on phones (qkRow), a menu on a tapped name (Whisper / Invite / Friend / Mute), Guild and Room tabs hidden until you are in one. js/chateasy.js | 615 |
| Desktop key for auto-hunt: Z on/off (starts at once with the last pick-up rule), in Settings > Keys (action auto), in the help keys list and the Auto tooltip. js/autokey.js | 616 |
| Online list tidier: each player one line with 💬 whisper and ⋯ (opens the other buttons for that player only). js/whocompact.js | 617 |
| 3D Burrowmole: rodent kind with B.mole (sits in a dirt mound with clods, big pale digging paws, pink star nose, tiny eyes, no ears or tail) | 618 |
| 3D Reed Snapper: new `turtle` kind in drawBug3d (low plated shell with rim and keel knobs, reeds and a cattail, chunky clawed legs, spiked tail, hooked beak, neck shoots out to snap) | 619 |
| 3D Rime Drakeling: new `drake` kind (see-through icy bat wings, S-curved neck, slim snouted head with swept horns, back spikes, long waving tail with an ice crystal, frost puffs on attack, snowflakes) | 620 |
| Party leader shown to everyone at once: gold crown over the leader's head, party box title names the leader, a centre notice + sound when the lead changes (js/partyleader.js) | 621 |
| Easier first-job trial: 15 kills (was 25), 8 drops (was 10; Cleric cores 6), and Corvin's Blessing while on the trial: +50% damage to your trial monster and 40% less damage from it, only for you (js/trialease.js) | 622 |
| Easier Novice job stories: 4 Turnip Sprites (was 6), 3 Ridge Rams (was 5), and while a Novice has a job story in progress, +50% damage to and 40% less damage from normal monsters in Windwhistle Heights and Willowmere Farms (js/trialease.js). | 623 |
| 3D Sky Griffin: new `griffin` kind (lion hind half with haunches, white scalloped eagle chest, hooked beak, grey ear tufts, raised feathered wings with dark flight feathers that beat and spread on attack, talons that strike, tufted tail) | 624 |
| 3D Void Stalker: wolf body in deep violet, a crest of dark spikes, twinkling stars on its coat, a soft void glow, a long tail with a violet tip | 625 |
| 3D Cinderling: blob body with a new `coal` look (faceted coal lump, glowing cracks, glowing eyes, flickering flame on top, embers, little feet) | 626 |
| 3D Lava Slug: new `slug` kind (low molten body glowing from inside, black hex crust plates edged with glow, lava bubbles, long swaying eye stalks, a cooling lava trail and ground glow) | 627 |
| 3D Marsh Leech: the slug body with a `leech` look (dark wet body, segment rings, pale side stripes, a thick raised head with a pulsing round toothed sucker, slime trail) | 628 |
| 3D Bog Mussel: new `mussel` kind (two dark-blue teardrop shells upright on an orange foot, curved growth lines, opening to breathe and gaping wide to snap, eye stalks, bubbles) | 629 |
| 3D Grotto Eel: new `eel` kind (rising from a dark rippling pool in a swaying S-curve, glowing spots down its sides, a smooth back fin, slim snouted head with a red mouth that gapes to bite) | 630 |
| 3D Pearl Clam: new `clam` kind (two domed pastel shells, the lid lifting back on its hinge to breathe and gaping to snap, fan ridges and barnacles, pink inside with a ring of white teeth and a pearl, a sprig of weed) | 631 |
| 3D Fluff Wool: the ram's sheep body without horns, cream fleece with big wool puffs and a fluffy topknot | 632 |
| 3D Relic Mimic: new `chest` kind (wooden chest built from faces with plank lines and iron bands, curved lid on a hinge that snaps open, rows of teeth, a lolling purple tongue, a blinking eye in the gold lock, stubby walking legs) | 633 |
| 3D Tusk Walrus: new `walrus` kind (low long blubber body with fold rings, paddle flippers, tail flipper, whiskered muzzle, thick tusks). Looks only. | 634 |
| 3D Mire Bloom and Bloomtrap: new `plant` kind (mud mound, leaf rosette, swaying thorny stem). Mire Bloom has a spotted snapping jaw head with teeth, yellow eyes and nectar drips; Bloomtrap has six pink petals that close when it snaps, a toothed mouth and drifting spores. Looks only. | 635 |
| 3D Vine Viper and Ivy Creeper: new `snake` kind (S-wave slither, raised neck, chevrons, leaves on the back, wedge head with yellow slit eyes and a flicking tongue, fangs on a strike) and `ivy` kind (a mound of leaf rings over a half-hidden stone, glowing eyes, two creeping vines that reach when angry, a small white flower). Looks only. | 636 |
| Waystation map packed tighter (js/waytight.js, user request "too much space between each map"): in Tobin's Waystation and the Waystone Shard the tiles step 62 px instead of 92 and are drawn at scale .8, so they stay big and nearly touch. The World map (M) keeps its wider spacing. | 637 |
| Trade and market fix (user report: could not give gold to a friend, "character not saved"): the game waits up to 10 s (was 4) for its save before a trade or purchase, and the server (work branch, needs a Render deploy) looks at the saved hero again for up to ~6 s before cancelling. | 638 |
| Speed (user request: "make the game 10x faster, same quality"): measured first. On a slow phone a hill coming into view could freeze the game for about a second: when Performance mode switched itself on, or after the flat ground picture was freed, every hill was repainted and that needed the whole region's ground rebuilt. Hills already painted are now kept (js/heights.js drawFeat). Tried and dropped: caching each 3D monster as a picture between frames (js/mobcache.js), only ~10% faster on a slow CPU and not worth steppier legs. | 639 |
| Battery (user request: "phone players save 10x more battery, same performance"): auto-hunt left running without a touch for 20 s now draws 30 frames a second instead of 60 (js/battery.js; boss fights keep 60, any touch brings 60 back at once, the game plays at the same speed). Measured: the game's own work during auto-hunt about halves. Told the owner 10x is not possible: the screen's light alone is a large share of a phone's battery. | 640 |
| Sitting poses easier to read (user request; the owner tried calm half-closed eyes first and kept the old eyes): with the new art the legs are drawn in front of the body as thick limbs, so each style shows at a glance: crossed shins, lotus, one leg stretched out, knees hugged, crouch, kneeling on the heels, legs wide, down on one knee, legs folded to one side (js/sitpose.js drawSitFront, called from js/hero2.js). Hands rest on the new knees or lap (SIT_HANDS2); stormcaller, cleric, oracle, templar and falconer keep their own hands (hands2). window.SIT_OLD = true shows the old legs. Looks only. Note: hero2.test fails on a negative ellipse radius both before and after this change. | 641 |
| Each calling known by its head, starting with the archers (user request: "see and recognise at once"; some jobs looked the same): js/jobhead.js draws a headpiece in the new art's style, called from js/hero2.js where hats go; a cosmetic hat always wins. Ranger: green archer's cap with a red feather. Sharpshooter: headband with a brass scope lens; Deadeye: gold glowing lens. Wildstalker: wolf-pelt hood with ears and fangs; Beastlord: dark pelt with glowing eyes. Falconer: leather cap with ear flaps and feathers; Skywarden: white cap with gold wings. window.JOBHEAD_OFF = true hides them. Next groups planned one at a time with a before/after sheet: swordsmen, mages, priests, shadows, smiths. Looks only. | 642 |
| Swordsmen headpieces (js/jobhead.js): Warden steel half-helm with a nose guard; Bulwark white helm with a red plume and gold crest; Aegislord gold helm with a white plume; Ravager horned helm; Warbringer black helm with dark gold-tipped horns; Runeguard rune circlet with a floating glowing crystal; Runelord three crystals. Looks only. | 643 |
| Mage outfits (owner: "focus on the outfit", "don't push any head gear"): js/jobbody.js adds one signature outfit piece per mage, called from js/hero2.js after the torso. Arcanist star-blue mantle and a long star stole; Stormcaller storm clouds on the shoulders with little bolts (Tempest Sage darker, more bolts); Hexweaver a torn witch's shawl with a magenta hex eye; Voidcaller a turning void on the chest and dark tendrils at the hem; Chronomancer brass gears on the shoulders and a clock face; Timeweaver the same in glowing gold. Job headpieces (642/643) are now OFF by default: they only show with window.JOBHEAD_ON = true, until the owner says. window.JOBBODY_OFF = true hides the outfit pieces. Looks only. Not pushed (owner: "don't push anything yet"). | 644 |
| Priest outfits (js/jobbody.js): Cleric sky-blue healer's tabard with a glowing heart; Templar steel breastplate with a turning sun, round pauldrons and a blue chevron skirt (Dawnknight copper and crimson); Oracle silver crescent collar and moon-phase orbs circling the waist (Starseer gold); Ascetic big wooden prayer beads with a red bead and tassel (Lotus Sage pink and gold). Looks only. Not pushed. | 645 |
| Shadow outfits (js/jobbody.js): Shade dagger bandolier and red scarf tails flying behind; Nightblade red ninja sash with long streaming tails and a spinning shuriken (Soulreaper cyan); Venomancer a green snake draped over the shoulders, head on the chest flicking its tongue (Plaguelord purple); Phantom ghost flames at the sides, a misty fading hem and a soul lantern (Umbral Dancer violet). Looks only. Not pushed. | 646 |
| Smith outfits (js/jobbody.js): Forgehand tool belt with tongs and a hammer, a soot smudge and rising sparks; Runesmith rune stones circling the waist and a glowing rune tablet on a chain (Forgemaster molten black and orange); Coinbreaker a chain of gold coins and a fat bouncing money pouch that flips a coin (Goldlord purple and gold with a ruby). All six families now have outfit pieces. Looks only. Not pushed. | 647 |
| Archer and swordsman outfits (js/jobbody.js), so every job has one: Ranger a leaf mantle; Sharpshooter an arrow bandolier and a bullseye badge (Deadeye black and gold, glowing); Wildstalker a wolf-fur mantle with paws and a fang necklace (Beastlord dark, glowing eyes); Falconer a feather skirt and a falcon's bell (Skywarden white and blue, gold wings); Warden a blue tabard with a shield crest over a mail skirt; Bulwark riveted plate tassets (Aegislord gold); Ravager a fur kilt, horned buckle, tooth chain and red war-ribbons (Warbringer black and gold); Runeguard ice crystals on the shoulders and a glowing rune belt (Runelord bigger, white). Looks only. Not pushed. | 648 |
| Outfit pieces when sitting (owner asked whether they show while walking): checked all 40 jobs walking left, right, away and sitting. Walking: all show. Walking away: the small chest badges hide on purpose (they are on the front). Sitting: the crossed legs covered most pieces, so js/hero2.js now draws the job outfit piece after the sitting legs, clipped just under the belt (by+8.5) so long skirts and hems don't paint over the lap. Looks only. Not pushed. | 649 |
| Head equipment refit, first 8 (the owner's note: hats should fit like the job headpieces): js/hatfit2.js redraws Straw Hat, Sand Turban, Frost Cap, Gloomcap Hat, Tyrant Helm, Scarecrow Hat, Foreman's Helm and Christmas Hat at the head's own size, covering the hair to the brow, in the new art's style. js/hero2.js tries hat2() before hero2Hat(). Shop and bag icons still use drawHat (unchanged). window.HAT2_OFF = true shows the old hats. Checked front, turning, facing the camera, back, walking and sitting. hat2() bobs and tilts the hat with each step (as hero2Hat did), and H2_SW swings the loose parts (turban tail, pompoms, scarecrow tip, christmas tail) in step with the walk. The other 57 head items: the newer hoods and helms already fit; crowns and circlets sit on top on purpose. Looks only. Not pushed. | 650 |
| Two more hats refitted (js/hatfit2.js): Ribbon Bow is now a big puffed satin bow with an inner fold and a knot, tied at the far side on a slim headband across the front of the hair, two tails that swing with the walk; Imp Horns are two ridged horns growing out through the hair, curling outward, dark red to black tips, tipping a little with each step. Checked side, turning, facing the camera, back, walking and sitting. Looks only. Not pushed. | 651 |
| Leaf Sprout and Lupe Ears refitted (js/hatfit2.js): the sprout is a little seedling growing out of the top of the hair (a pinch of soil, a springy stem, two veined leaves and a pink bud) that bounces with each step; the Lupe Ears are furry grey wolf-pup ears set into the hair with pink insides, white fluff and fur tufts at the root, which flick now and then. Note: the hair's top curls are drawn over anything rooted above hy-18, so things growing out of the head root there. Looks only. Not pushed. | 652 |
| Thorn Crown refitted (js/hatfit2.js): a wreath of two twisted thorny vines wrapped round the head over the hair, bone-coloured thorns pointing out and up, leaves, and a red rose on the far side of the face. Gloomcap Hat was already done in 650. Looks only. Not pushed. | 653 |
| All remaining head items that sat flat on the hair refitted (owner: "do it all"), 26 in js/hatfit3.js: crowns (Ember, Molten, Amber, Tidecaller, Hollow, Regent's, Siren, Sigilheart, Pearlcrest coral) are rings in perspective round the head, back points behind the front band, gems turning with the face; circlets and wreaths (Eaglecrest, Reedwater, Antler, Tempest, Arcane, Blossom, Breezeleaf, Aurel, Viperfang, Glenmoss) wrap the brow, front half only; Thornhide is a bramble ring; Rime Halo and Starfall Diadem float with orbiting frost/stars; Gourd Lantern is a carved pumpkin worn over the head with a flickering face; Paper Lantern a glowing lantern hat; Bogwitch a lily pad draped over a cap with a flower and a drip; Redrock a cap with a visor and goggles. Seen from behind, front gems and badges hide (H3_BK). The other 26 (hoods, helms, caps) already fitted and are unchanged. All 65 head items now fit. Looks only. Not pushed. | 654 |
| Crowns sit lower (owner: "the crown should be a bit lower"): h3Crown's ring centre moved from hy-13 to hy-8, so all 9 crowns (Ember, Molten, Amber, Tidecaller, Hollow, Regent's, Siren, Sigilheart, Pearlcrest) sit down round the hair just above the brow instead of perched on top. Checked side, facing, back, walking and sitting. Looks only. | 655 |
| Hat icons redrawn (owner: "improve the icon of each item", hats first): js/haticons.js draws each of the 65 head items' icons as the hat is worn in the game (the hatfit2/3 drawing, or the hero's own hat drawing for the rest) on its own with no head under it (owner chose this over a head with a face or a head with hair only), turned a little, centred and fitted to the icon box. Before, icons were the old flat hat drawings on a bare skin dome and no longer matched the refitted hats. window.HATICON_OLD brings the old icons back. Looks only. | 656 |
| All other item icons improved (owner: "improve all the rest"). js/iconfit.js: every icon except hats (haticons.js) and sigil cards is drawn 3x on a spare canvas, measured (faint glows left out), scaled to fill the box and centred; one canvas per level since a recipe draws its item inside itself; ICONFIT_OFF turns it off. js/iconplus.js: the 9 boots that still had the plain two-block picture (Leather, Trail, Ironshod, Windstep, Stormsteel Greaves, Lupe-paw, Scarab, Yeti...) are one proper side-view boot (sole, heel, cuff, laces; greaves get plates, rivets and a knee guard); the 126 recipe scrolls show the item they teach big with a small rolled scroll in the corner. ICONPLUS_OFF turns it off. Looks only. | 657 |
| New link picture for Facebook/LINE (owner: a boss fight with effects, the boss in the centre, heroes from different sides, real crit effect, the boss reacting, heroes holding weapons): img/share.jpg (1200x630): the Cinder Wyrm in the centre reeling from the hits (tilted, the game's white hit flash faintly over it, shake marks); four heroes in the new outfits and hats, holding their weapons, attacking from all sides: Arcanist (Starfall Diadem) casting a beam from the left, Dawnknight (Sigilheart Crown) diving from the upper left, Warbringer (Tyrant Helm, drawn mirrored) leaping in from the right, Nightblade (Hollow Crown) charging from below, seen from behind. The game's own crit look (floatImg/drawCritBurst starburst numbers, critburst gold rays), plus drawn effects kept slender and tapered (owner: "เรียว ไม่เหลี่ยม"): needle rays, crescent slashes sharp at both ends, thin dash streaks, embers; no ground rings under the heroes in the air. The boss fights back (owner: "all of them"): fire breath at the Arcanist, caught by her round magic barrier; a three-line claw swipe on the Warbringer with a red damage number (game number style). Buffs: the Dawnknight glows gold (blessing, rising sparkles), the Warbringer glows red (rage). Thai text in Kanit top left, the play button bottom right, a 'new update!' tag. The og:image/twitter:image links carry ?v=658 so Facebook fetches the new picture. Looks only. | 658 |
| Smoother crowded maps (owner: "the game running smoother", lighter monsters): when a device is struggling (js/battlesmooth.js step 1 or more), 3D monsters that are calm and over 170 units from the hero share one picture per kind, heading (8) and walking/standing, redrawn 10 times a second (js/farmobs.js). Near, chasing, targeted, hit or biting monsters are drawn in full. Measured in Greenmoss Meadow with the CPU slowed 4x: game work per frame about halved (61/67/51 ms to 26/35/24 ms); spikes remain. tests/smooth.test.js already crashes without this change. window.__farForce pins it for comparing. Looks only. | 659 |
| Missing scenery (owner: "I cannot see the rocks", some maps): reproduced by emptying the stored scenery pictures (FL_SPR and friends) while the blankguard canary survives: rocks and spikes stayed gone. js/blankguard.js now checks three real scenery pictures every 5 s and redraws all of them on returning to the game. Likely cause of the report, not confirmed on the owner's phone. | 659 |
| First five minutes (owner: "the first 5 minutes"): played as a new hero on a phone in Thai. The tips sent a level 1 hero at the nearest monster; against a Hopper (lv 4) the hero died 2 of 4 times. The hand, goal chip and red button now pick the weakest monster nearby during the tips (tutEasy). The loot tip no longer waits when nothing dropped; the hand points at Save while stat points are unsaved; stat names, level line, first title toast and two region cards are in Thai; so is the death message. No numbers changed. | 659 |
| Headpieces for the other 20 callings (mages, priests, shadows, smiths) in js/jobhead2.js; all 30 now have one. Still switched off (window.JOBHEAD_ON) until the owner says to show them. Also removed a stray line across the face of the wolf hood. | 660 |
| Faster start (owner: "next", faster startup): js/iconplus.js drew every pair of boots twice while the game loaded; now only when a pair is first shown. About 0.1-0.3 s of 4 s on a 4x-slowed processor. | 661 |
| Sigil fusion effect (owner: "เพิ่ม effect ตอนรวม sigil"): js/fusefx.js plays over the Sigil Forge window (the old ring was hidden behind it): three sigils spiral in, flash, the new one is revealed; Radiant is longer and gold. Tap skips, tap again closes. Fusion itself runs first and is unchanged. window.FUSEFX_OFF turns it off. | 662 |
| Refine and Awaken full-screen (owner: "effect สวยๆแบบนี้กับ refine และ awakening"): js/gearfx.js. Refine follows js/refineshow.js's clock, sounds and result (others still see the small show); Awaken hides the line until its reveal. Tap skips, tap again closes. window.GEARFX_OFF turns both off. | 663 |
| Calmer level up (owner: "มันเยอะไป เอาแต่พอดีแต่ยังดูดี"): js/levelfx.js: one soft light, one ring, a few stars, one label; the older layers rest. Calling changes keep the big pillar. | 663 |
| Bag card opened and closed on one tap (player video): js/twothumb.js could press a button twice when the phone lost track of a finger; now lost fingers are forgotten and one tap counts once even if the window redraws. Quick repeat taps on a bag item keep its card open (js/ui.js invopen). tests/bagtap.test.js. | 664 |
| Sigil pictures without the dark card, name on one line (owner request): js/sigilpics.js draws the monster cut out like a sticker (no ground shadow), Radiant in gold rays; js/sigiltiles.js keeps sigil tiles the same size as other items and fits the short name (no "Sigil", no "the ..."; full name on the card). Grouped Storage/cart tiles are equal width again. | 665 |
| Update button says what is new (owner request): js/update.js + WHATSNEW in js/data.js; folds to the small pill after 15 s; the same lines once in the chat after updating. tests/whatsnew.test.js. | 666 |
| Safer start (owner request): within 620 units of where new heroes start in Greenmoss Meadow only Sproutlings appear; about 6 in 10 of them appear there. The rule is in two places, keep them the same: js/combat.js EASY_START (offline) and the server's routes/embervale/sim.js EASY_START (online). Only places changed, no monster numbers. tests/easystart.test.js. Needs the server deploy to work online. | 667 |
| New-player report counts a person once (owner request): a link opened in a chat app and then in the browser made two rows. "Open in browser" now carries the id (jy=<id>.<time>, good for 10 minutes, removed from the address at once); a browser that already knew the player marks the chat-app row as no new player; the server pairs the rest by device and time (pairRows in routes/embervale/journey.js). tests/journeyonce.test.js, server tools/embervale-anticheat/journey-test.js. | 667 |
| Skill icons of every job redrawn (owner request): most were a letter or a sign. js/skillpics.js (tools: sword, shield, flame... and the badge), skillpics1.js (Novice and first callings), skillpics2.js (second and third callings, movement skills). A new skill needs an entry in SKART, or it falls back to the old badge (js/skillicons.js). Looks only. tests/skillpics.test.js. | 668 |
| Skill effects, balanced | `js/fxbalance.js` (loads last): one table for all jobs. Whole-screen flashes are capped, wide washes are fainter, small skills are drawn larger. Ambush and Savage Volley have their own effect. Looks only. Test: `tests/fxbalance.test.js` |
| Two new skills (owner request, to even out the number of skills per job) | `js/newskills669.js` (Gale Shot for the Ranger family, Trinity Runes for the Runelord), looks and sounds in `js/newskills669fx.js`. The push uses Shadow Swap's hit message (`mx`, `my`), so the server needed no change. Test: `tests/newskills669.test.js` |
| How a boss falls (owner request: "some just spin") | `js/bossfall.js` (v2.3.670) replaces `FXK.b3Die` from `js/bossanim.js`. `BF_OF` says which kind each boss is (ember, ice, leaf, stone, shadow...), `BF_KIND` how that kind comes apart and its colours. The boss is drawn once to a picture, then only the picture is moved and cut up. A boss no longer tips over while the server confirms the kill (`js/moblife.js`). Looks only. Test: `tests/bossfall.test.js`. |
| Daily quest chest (owner request) | `js/dailychest.js` (v2.3.671). All 5 of Hollis's dailies done = a chest: 1 Ember Ore + 1 Glintstone (2 + 2 from Lv 60), 20% Gear Box; every 7th chest also a Sigil Box. A missed day keeps the count; an unopened chest waits in `P.dchest.ready`. Numbers are in `DCHEST` and `dcOre()`. Client only. Test: `tests/dailychest.test.js`. |
| Gale Shot pushes players (owner request) | `js/pvpcc.js` 'push': 30 px (`PVPCC_PUSH`), 5 s immunity (`PVPCC_PUSH_IMMUNE`), v2.3.672. Test: `tests/pvpcc.test.js`. |
| Emberkeep tower (owner request) | `js/keeptower.js` (floors `keep1`-`keep3`, mazes grown from `TOWER_MAZE` seeds, the Gate Warden's numbers; run `tools/export-world.js` again after changing a seed or size) and `js/keeptowerfx.js` (rules, hall, drawing), v2.3.672. The zone `keep` is now the 4th floor and works with the server exactly as before (ring, PvP). The 3F stairs open while the Gate Warden is down (respawn 120 s). Outside a war the top belongs to the owner guild: others are kept out, members get a fire (full HP/SP) and a chest once a Thai day (Lv x 100 gold, 1 Ember Ore, 1 Glintstone; `P.gtChest`). No shard, charm or bond goes past 1F. `gate:true` keeps the Warden out of quests and boss boards. An older server does not know floors 1-3: one player's game runs the monsters until `world.json` (from `tools/export-world.js`) is deployed. Tests: `tests/keeptower.test.js`, `tests/guildwar.test.js` (local server). |
| Guild war merit, stars, rush (owner request) | `js/warmerit.js` here and `routes/embervale/warstats.js` on the server (all point and medal numbers: `PTS`, `MEDAL`; prices: `WMR_SHOP`), v2.3.673. The server counts; a knock-out and a heal are reported by the player they happened to and checked. Results wait 24 h in memory (lost if the server restarts); `P.gwRes` stops double pay. Needs the server deployed; with an older one nothing shows. Test: `tests/guildwar.test.js` (local server). |
| Market by kind (owner request) | `js/marketcats.js`, v2.3.673: kinds with counts, order, "Fits me"; Browse and Sell share the kinds (`MKC`). The server still sends only the newest 120 listings. Test: `tests/marketcats.test.js`. |
| Last chat line not covered on phones (owner report) | `qkFit` in `js/chateasy.js`, v2.3.673: the open chat ends at the measured top of the chat bar (`--qkbar`, `--qkz`), no fixed heights. Test: `tests/chatfit.test.js`. |
| Founding a guild is harder (owner OK) | `js/guildfound.js`, `GUILD_COST`/`GUILD_LV` in `js/guild.js`, `SHARD_DROP` in `js/boxes.js` (mini 12%, boss 35%, world 100%), v2.3.676: the Guild Stone (id still `guildseal`) is forged from 5 `guildshard` + 10 Ember Ore + 10 Glintstone. The server checks and takes the price from the saved hero (`FOUND` in routes/embervale/guild.js). `noAsk` items are never asked for by quests. Old guilds unchanged. |
| Cart window explains itself | `ccWhy`, `ccNear` in `js/cartcraft.js`, v2.3.674; `/craft` shows the Cart tab, building stays at a smith. |
| Scenery and hero vanishing near some monsters | The hem glow in `js/robe3d.js` counted more points than a plain robed monster has (Ash Wraith, Flame Wraith), and the hidden error left the canvas moved. Fixed in v2.3.675; `CTX_D` in `js/render.js` also puts the canvas back after every drawing (`CTX_D.left` counts how often it had to). Test: tests/drawleak.test.js |
| Card saying what you received (user request) | `gotCard(entry,n,'buy'/'make',gold)` in `js/gotcard.js`, v2.3.677. Called by shops, the ore tab, the Market Board and player shops; `GC_ACTS` (smelting, crafting, the lab, war medals) are watched by comparing the bag. Taps go through it. |
| Refine animation redrawn (user request) | `rscScene(g,s,t,u,{small})` in `js/refinescene.js`, v2.3.677: one scene for your own full screen (js/gearfx.js) and, as a mini one without the anvil, over other heroes' heads (`rsDrawAt` with `other`; owner: sound + mini is enough). Others hear it through `scFar` (js/sharefx.js): half volume beside them, fading and duller to silence at SC_HEAR. `rscArt(id)` turns long items flat by measuring the icon. Timing, odds and sounds still js/refineshow.js. |
| Guild war on every tower floor (user request) | v2.3.678. During a war only: `TOWER_WAR.on` makes the war map of keep1-3 (`js/keeptower.js`: open middle way + square with a flag), `js/warfloors.js` switches it, draws flags, arrow and floor bar, and sends the fallen to the highest floor whose flag their guild holds (`wfHome`). Server: `routes/embervale/guildwar.js` (`FLAG_PTS` 10/15/20 a minute, `EMBER_GW_FLAG_S` 10 s, `fl` in `gwState`, `warZone` for fights), `sim.js` `setWar`; `tools/export-world.js` writes `tw` (war tiles) and `flag` per floor. An older server sends no `fl`: the game then keeps the maze. Tests: `warfloors`, `keeptower`, `guildwar` (needs the local server). |
| Online badge only counts (user request) | v2.3.682: a tap no longer opens `#whoList` (`window.WHO_LIST` turns it back on, for tests). The owner will decide later where its buttons go. |
| Place cards (user request) | v2.3.685: monsters use the sigil picture (`mobStickerURL`, js/sigilpics.js), five across; no weakness line and no road/distance line. The small element mark on each monster stays. |
| Same item twice in the bag (user report) | v2.3.684: `bagTidy` (js/trade.js) joins stacks of one kind when saving and when a hero is loaded; totals never change. Tested in `tradesafe`. |
| Add to an open shop (user request) | v2.3.683: `vsAdd`/`shopAdd` in `js/trade.js`, server `vendAdd`/`vendAdded` (needs the new server). Tested in `trade`. |
| Change an open shop (user request) | v2.3.682: rename (`shopRename`, server `vendTitle`), sale sound `sfx('sale')` + `gotCard(..,'sell')` (`vendRing`). `js/trade.js` `vsEdit`, server `vendEdit`/`vendEdited` (needs the new server; the old one never answers and the window says try again). After an edit a buyer who saw the old list gets the new one instead of being charged (`shop.edited`, `vendSeen`). Tested in `trade`. |
| "That shop is closed" under an open sign (owner report) | v2.3.681: the server keys a shop by socket id, so a reconnect lost it. `js/trade.js` `vendAgain` reopens it on 'joined' with what is left; no sign meanwhile (`TR.again`). Tested in `trade`. |
| Player shops redrawn (user request) | `js/trade.js`, v2.3.680: `PANELS.vendview` cards with − + All and the total (`TR.bq`), `PANELS.myshop` the owner's own shop (click yourself, `#myShopPill`, or Open a shop). The old box clashed with the quest tracker's `.tq`. Test `vendview`. |
| Tidier play screen (user request) | `js/playtidy.js`, v2.3.679: boss fight clears the top (`body.ptBoss`), whole counts and faint empty slots on phones, short gift buttons, two-row desktop menu from 1520 px, no second boss card under the boss bar. Goal line widths in `js/goal.js`. Test `playtidy`. |
| Windows fit a computer screen (user request) | `js/deskwins.js`, v2.3.679: width per window (`DW_SIZE`), two sides through the phones' own split (`DW_TWO`, `js/panelfold.js` pfDesk), two columns of sections (`DW_COLS`). From 1000 px wide, never on touch. Test `deskwins`. |
| Frostfall taken out, Christmas only in December (user request) | `js/festival.js`, `js/xmas.js`, v2.3.679: `festNow` gives null in December, `snowNow` keeps the snow; leftover Frost Ribbons can still be traded (`festbuy` 'oldprize'/'oldtreat'). |
| Tower walls, gate, chest gone when coming back to a floor | v2.3.678: the furniture is added in a `renderZone` wrapper (`js/keeptowerfx.js`), as groundkeeper.js repaints regions with new objects. |
| Desktop status card, top-centre cards (owner request) | `js/hudcard.js` (CSS: portrait 72 px with HP and SP beside it; phones unchanged) and `js/topstack.js` (region card and achievement card slide under the gift buttons and each other), v2.3.672. Tests: `tests/hudface.test.js`, `tests/topstack.test.js`. |

**Tried and dropped (they stay 2D)**
- **Knights:** the boxy `drawGiant3d` body looked like robots, so v2.3.605 gave them a new `knight` kind instead (see the table above).
- **ivycreeper, vineviper:** didn't fit the blob and worm bodies; they need a proper snake/vine body.
- **Walkers (after 607):** frostbeak (penguin kind), burrowmole, tuskwalrus (rodent with mound/tusks), reedsnapper, geodetortoise (turtle kind). All five looked worse than the 2D art (chunky penguin, plate-like mound, blobby shells, rat-like walrus) and were thrown away, not committed.
- **Deep Grotto Eel (grottoeel2, 2026-12-21):** tried on the `snake` kind with a swim option (floating body, lure, fangs, ripples); it came out thin and stiff with a boxy head, so it was thrown away. After it the owner chose to stop the 3D work.
- **Moths and bees (after 607):** galemoth, lanternmoth, prismmoth, orchardbee, bumblewing (moth kind). Wings came out small and stubby and the bees looked like barrels; the 2D art already turns and flaps. Thrown away.

**Still 2D: the owner agreed to STOP the 3D conversion here.** The 2D art for the rest is already detailed, and the last two groups both looked worse in 3D. Only fix a single monster in 3D if the owner points at it. The list below is just for reference.
- **Odd ones left:** magmaelemental and pyretitan (need their own bodies: a lava pillar, a burning log cage)
- **Ghosts and wisps:** the six robed ones are 3D (607); the rest stay 2D by the owner's choice.
- **Skeletons and imps:** bonearcher, moltenknight, bonewarden, emberimp, iceimp, hellimp
- **Others:** frostbeak (penguin, walks), burrowmole, reedsnapper, rimedrake, skygriffin, voidstalker, galemoth, lanternmoth, orchardbee, bumblewing, prismmoth, geodetortoise, mirebloom, bloomtrap, cinderling, lavaslug, marshleech, bogmussel, grottoeel, pearlclam, fluffwool, relicmimic, tuskwalrus, astralserpent
- **Owner feedback so far:**
  - The owner disliked the first dog-rig rodents ("ugly") and earlier said 2D can look better.
  - Normal monsters must not look too close to the bosses.
  - If a 3D try looks worse than the 2D art, say so and keep the 2D.

## Tools for previewing (in `tools/mob3d/`)

Run them from any folder; images are written to the current folder.
- **`node tools/mob3d/left2d.js`:** lists every normal monster still drawn in 2D, grouped by shape.
- **`NO_WEB=1 node tools/mob3d/preview.js out.png id1,id2,…`:** a still image with rows of NOW (2D) and NEW (3D) in 4 directions.
- **`NO_WEB=1 node tools/mob3d/video.js framesDir id1,id2,…`:** writes frames for a walking/attacking clip. Then make an mp4:
  `ffmpeg -framerate 30 -i framesDir/f%04d.jpg -c:v libx264 -pix_fmt yuv420p -vf "scale=trunc(iw/2)*2:trunc(ih/2)*2" out.mp4`
- **`node tools/mob3d/liveversion.js`:** prints the VERSION the live site serves (use it about 75 s after a push).

## Tests to run before asking to push

```
NO_WEB=1 node tests/run.js moblooks crowd codex mobstrike mountart bossfight nightmobs
```
At v2.3.603 this gave 56 passed, 0 failed. For the ranks window also run `ranks`.

## How to ship (only after the owner says OK)

```
git fetch origin main ccr-1d037283-iaccc1 && (git merge-base --is-ancestor origin/main HEAD || git merge --no-edit origin/main) && git merge-base --is-ancestor origin/ccr-1d037283-iaccc1 HEAD && git push origin HEAD:main HEAD:ccr-1d037283-iaccc1
```
**The live site (Vercel production) deploys from `ccr-1d037283-iaccc1`, not main** (main only makes a preview), so push both. Then wait about 75 s and run `node tools/mob3d/liveversion.js` to check that the new VERSION is live.

## Hourly world-bot job (server)

A scheduled task in the old session improved one small thing in the server's world bots each hour, until 2026-12-24. Each round was tested locally and pushed to the server work branch only, never deployed without an OK. It belongs to the old session; a new account would need to set it up again if wanted.
