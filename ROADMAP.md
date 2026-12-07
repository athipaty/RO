# Sigilheart roadmap

We build the game stage by stage. Each stage ends with `npm test` passing (see `tests/`) and a push, which deploys to Vercel.
Everything stays original: a classic 2.5D MMO feel, but no names, art, maps or music from other games.

## Stage 1: Foundation and character creator ✅ (v0.7.0)
- [x] Split `index.html` into `css/style.css` and `js/*.js` (no build step)
- [x] Browser tests in the repo: `cd tests && npm install && npm test`
- [x] Character creator: hairstyle, hair colour, eyes, skin, with a live turning preview
- [x] Chosen look is saved and shown to other players
- [x] Version shown on the title screen
- [x] Private rooms: add `?room=yourname` to the link to play only with friends who use the same link

## Stage 2: Own game server and accounts
Server code lives in center-kitchen-backend (`routes/embervale/`, `models/embervale/`), Socket.IO namespace `/embervale`.
- [x] 2a. Live play through our own server (public broker kept only as a fallback)
- [x] 2a. Sign up / log in; characters saved in MongoDB (play from any device), move a guest character into an account
- [x] 2a. Channels: busy rooms split into channels of 40
- [x] 2b. Server runs monsters, drops and damage checks (player-hosted monsters only as a backup)

## Stage 3: Social
- [x] Player shops: sit with a sign, others click to buy
- [x] Parties: invite, shared EXP, party chat, party members on the minimap
- [x] Two-sided trade window (both players confirm)
- [x] Whispers, friends list, chat tabs (all / party / whisper)
- [x] Party loot rules: each their own or take turns (v0.35.0, server)

## Stage 4: Items and progression
- [x] Equipped gear visible on the character (body armour v0.36.0; weapons and hats earlier), item details, equipment window
- [x] Gear upgrading +1 to +10 with failure chance at high levels (smith)
- [x] Storage NPC, weight limit, item rarity colours
- [x] Second-tier jobs (2 per class) and a skill tree screen (v0.15.0)

## Stage 5: World and content
- [x] New regions and multi-floor dungeons (Mossdeep Caverns, v0.19.0)
- [x] Story quests with NPC dialogue, daily quests (v0.16.0)
- [x] World bosses on timers with an MVP reward for top damage (v0.17.0)
- [x] Timed events: EXP Weekend, Golden Hour, seasonal Hearthvale (v0.39.0)

## Stage 6: Guilds and PvP
- [x] Guilds: create, emblem, ranks, guild chat (v0.20.0)
- [x] Arena: 1v1 and team duels with rankings (v0.43.0: Ember Arena, ranked 1v1 and 2v2, top 20)
- [x] Guild-versus-guild territory event (v0.44.0: Emberkeep guild war, nightly 20:00)

## Stage 7: Polish and launch
- [x] Phone performance, settings menu, key remapping (v0.40.0: Settings window with volumes, interface size, performance mode and key remapping)
- [x] Moderation: report, mute, admin panel (mute v0.41.0; reports and admin window v0.42.0, server PR needed)
- [x] Error logging, backups, hosting cost review (v0.45.0: Admin → Errors, backup download, docs/OPERATIONS.md)
- [x] Public landing page (v0.46.0: welcome.html)

---

# Feature backlog (classic 2.5D MMO feel, all original content)
Size: S small · M medium · L big · (server) needs Stage 2b. Ticked items are live.

### Characters and look
- [x] 1. M Body choice in the creator (v0.63.0: Build: Standard, Broad or Slender; also at Lune the Stylist)
- [x] 2. M Equipped gear visible on the body (armour v0.36.0, shield and job mantles earlier; weapon slung on the back in town, sitting or riding v0.62.0)
- [x] 3. S Lower/middle headgear slots (v0.57.0: Face and Mouth slots, 8 items at Ilsa's and the smithy)
- [x] 4. M Hair dye / stylist NPC (v0.49.0: Lune the Stylist in Hearthvale)
- [x] 5. M More animations: casting pose, hurt frame, death pose, per-weapon attacks (melee swing v0.43.0; casting, flinch and falling v0.50.0)
- [x] 6. S Status icons over heads (buffs, poison, stun)

### Combat feel
- [x] 7. S Attack speed you can see (swing speed follows ASPD, Attacks/sec in Stats)
- [x] 8. S Cast bars for spells, cancelled by moving, interrupted by being hit
- [x] 9. S "Dodge" and "Lucky!" dodge text (LUK)
- [x] 10. M Elements and an element damage chart
- [x] 11. M Monster size and race bonuses (v0.56.0: weapon vs Small/Medium/Large, 7 races, race charms at the smithy)
- [x] 12. M Status ailments (poison, stun, freeze, sleep, silence, blind)
- [x] 13. S Weight penalties: 50%+ no regen, 90%+ cannot fight
- [x] 14. S Potion cooldowns tuned for melee play (v0.56.0: HP, SP and cure timers apart; close-range fighters drink fastest, AGI helps)
- [x] 15. M Monster skills (v0.68.0: heal, blink, magic bolts; run by the server; summoning stays with mini-bosses)
- [x] 16. M Looter monsters and monsters that call friends (v0.68.0: Cave Bats and Dune Jackals snatch ground loot; pack monsters call their kind)

### Items and economy
- [x] 17. S Item weight and carry limit (STR raises it)
- [x] 18. M Refining +1 to +10 with failure chance
- [x] 19. M Slotted gear variants (v0.58.0: picked-up gear rolls 0-4 slots around the usual count, shown as [n])
- [x] 20. S Rarity colours and world announcements for rare drops
- [x] 21. M Storage NPC and a pushcart (cart v1.0.3: rent from the storage keepers, second load that rolls behind you)
- [x] 22. M Crafting and brewing (v0.48.0: 9 brews and 9 forged pieces from monster materials, /craft)
- [x] 23. L (server) Player shops while sitting
- [x] 24. L (server) Trade window
- [x] 25. S Gold sinks: inn with a Well rested EXP bonus, stat and skill resets (v0.28.0; travel fares already existed, no repairs)

### Classes and skills
- [x] 26. M Skill tree screen with prerequisites
- [x] 27. L Second jobs (2 per class) with a job quest (v0.15.0)
- [x] 28. L Rebirth / third tier (v0.66.0: rebirth at Seer Valen in Aurelmark, Lv 70 + advanced calling job 50; third-tier callings still to do)
- [x] 29. M Support skills on other players (needs parties) (v0.18.0)
- [x] 30. M Ground-target skills (v0.59.0: Thorn Snare, Ember Wall, Haven; area skills aim at the ground)
- [x] 31. S Choose which skill level to cast (v0.27.0)

### World and exploration
- [x] 32. M A capital city with districts (v0.65.0: Aurelmark west of Hearthvale; Gemcutter adds sigil slots, Library bestiary)
- [x] 33. M Named warp portals and a teleport NPC network (covered: portals show where they lead and its level; Tobin's Waystation sends you to any visited region)
- [x] 34. M Multi-floor dungeons (v0.19.0)
- [x] 35. S More teleport items: Waystone Shard, Kinship Charm (v0.30.0)
- [x] 36. M Day/night and weather per map (v0.26.0)
- [x] 37. S Bigger minimap and a world map (v0.29.0)
- [x] 38. S Region name banner on entry
- [x] 39. M 40+ monsters with elements, sizes, races (v0.67.0: 41 monsters, twelve new across every region)

### Monsters and bosses
- [x] 40. L (server) Timed world bosses with an MVP reward (v0.17.0)
- [x] 41. M Mini-bosses with minions (v0.22.0)
- [x] 42. S Monster info window (right-click or the Info button)
- [x] 43. M Pets (v0.47.0: tame with a Taming Charm, Pet Snacks, bonuses, /pet)
- [x] 44. M Mounts (v0.54.0: Meadow Hopper and Grey Lupe at Tobin's stable, R to ride)

### Social
- [x] 45. M (server) Parties
- [x] 46. M (server) Whispers and friends (block list: covered by /mute, which hides chat, whispers and every request)
- [x] 47. S Chat commands: /help /where /who /sit /stand /exp /roll /emotes /clear
- [x] 48. M (server) Chat rooms (v0.69.0: /join, /part, /rooms, /room and a Room tab; across all regions)
- [x] 49. L (server) Guilds with emblems (v0.20.0)
- [x] 50. L (server) Guild war (v0.44.0: Emberkeep)
- [x] 51. M (server) PvP arenas and duels (duels v0.21.0; Ember Arena with rankings v0.43.0)
- [x] 52. S More emotes and an emote bar (v0.51.0: 24 emotes, quick bar of favourites on E)
- [x] 53. S Partner system (v0.55.0: the Kindred Bond, /bond)

### Quests and events
- [x] 54. M NPC dialog windows with portraits and choices (v0.16.0)
- [x] 55. M Quest log with tracking (v0.16.0)
- [x] 56. M Daily hunting board (covered by Guildmaster Corvin's hunting contracts and the daily quests)
- [x] 57. M Seasonal events (v0.64.0: five festivals a year, tokens from monsters, Festival Keeper Pim trades limited hats and treats)
- [x] 58. S Achievements and titles (v0.47.0: 23 achievements, titles under names, /ach)

### Interface
- [x] 59. M Classic basic-info window (covered by the status box: HP, SP, base and job levels with EXP %, gold, weight; B folds it)
- [x] 60. M Equipment window with a paper doll
- [x] 61. S Draggable windows that remember their place (v0.34.0)
- [x] 62. S Several hotbar rows with drag and drop (v0.56.0: ⊞ adds up to two rows, Alt+1–8 and F1–F8)
- [x] 63. S EXP per hour (/exp) (floating "+EXP / +Job" over the hero removed in v1.21.5: the status box bars show it)
- [x] 64. S Name colours (players, nearby allies, guests, calm/aggressive monsters, bosses)
- [x] 65. S Shift-click to attack in place (v0.32.0)
- [x] 66. S Screenshot key (v0.52.0: P, or Photo in the phone menu)

### Sound and atmosphere
- [x] 67. S Footsteps that change with the ground (v0.53.0)
- [x] 68. S Ambient sounds per map (v0.53.0: switch in Settings)
- [x] 69. M More original music themes (v0.55.0: Arena, Emberkeep, Mossdeep Caverns)
- [x] 70. S Level-up light pillar, also seen on other players (v0.32.0)

# Stage 8: endgame, builds and smoothness (from player feedback)
- [x] 71. M Character slots (3 per account) and storage shared by an account's characters (v0.95.0, server)
- [x] 72. L Build variety: passives and stat-scaled skills for every calling, build stats on gear, sigils and brews (v0.96.0–v0.97.0)
- [x] 73. M A signature animation for every skill (v0.98.0–v0.99.0)
- [x] 74. M Gear Awakening and Sigil Fusion with Gemcutter Sela (v1.0.0)
- [x] 75. M Smooth big fights: shared monster pictures, cached damage digits, no layout work every frame (v1.0.1)
- [x] 76. S Build guide with next-skill and next-stat hints (v1.0.2)
- [x] 77. M Pushcart (v1.0.3)
- [x] 78. M Smooth crowds of players: other heroes drawn from cached pictures in busy towns and boss fights (v1.1.x, js/perfplayers.js)
- [x] 79. M Sigil album: collecting every sigil of a region gives a small permanent bonus (v1.0.4, /album)
- [-] 80. L (server) Endless Spire: dropped (decided 2026-11-14)
- [x] 81. S Build loadouts: save two skill and stat setups and swap between them at the Guild Hall (v1.3.0, js/loadouts.js)
- [x] 82. M Mirelight Fen: a Lv 55–70 marsh east of Frostpeak Pass, seven monsters and the Mire Matriarch (v1.7.0)
- [x] 83. S Auto-hunt Stay here: fight around one spot, skills first, without wandering (v1.8.0 Hit button, merged into the Auto card in v1.8.2)

# Stage 9: launch polish (Google Play) and a living economy
- [x] 84. S Job choice with picture cards, English job names in every language, and a confirm card (v1.18.2–v1.18.4)
- [x] 85. L The Shade's advanced callings: Nightblade, Venomancer, Phantom (v1.19.0)
- [x] 86. S Corvin offers only the advanced callings you have earned from your first-job path (v1.19.8)
- [x] 87. M (server) Connection display and smoother other players: ping dots, walks sent with their path (v1.19.3–v1.19.6)
- [x] 88. S Stat and skill points need Save; a cleaner trade window; requests in the middle of the screen (v1.19.4–v1.19.7)
- [x] 89. L (server) Market Board: sell to players who are offline (v1.20.0)
- [x] 90. M Game-like look: title screen, window cards, solid buttons, level-up and rare-drop moments (v1.20.1–v1.20.4)
- [x] 91. S First steps for new players: a tip card that ticks off the basics (v1.21.0)
- [x] 92. M (server) Leaderboards: highest level, richest, top hunters, per season and all time (v1.83.0: ☰ → Ranks, monthly seasons with a Hall of Fame)
- [x] 93. M Google Play launch kit: app icon set, store screenshots, short and long description (English and Thai) (v2.2.0: store/, privacy page, Delete account; publishing steps in store/ANDROID.md)
- [x] 94. M PvP support skills (v2.2.1, js/pvpward.js): Windveil, Stone Ward, Hushfield, Aegis Prayer, Rally Call; Purify now works in player fights; the stun limit was already there (v2.1.2: 4 s immunity). Ember Sight dropped: the game has no hiding to reveal
