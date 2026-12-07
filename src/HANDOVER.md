# Clue Detectives: handover

Written 22 Nov 2026 for whichever model picks this up next. Read this first, then the source files listed under "Where everything lives".

## What it is

Clue Detectives is Pei-Pei's in-session inferencing app. She is a speech pathologist in Brisbane who uses it one to one with children, on a laptop or iPad the child can also see. It is a private claude.ai artifact with per-child data saving.

- Artifact slug: `b3826798-1dda-480b-98c0-b38f2c57d7d7`
- URL: https://claude.ai/artifact/PAfPmMJ2nBBoampMviVV6v
- Capabilities declared: `db` and `user` (same pattern as her DTTC app). Republishing keeps them.

## How she likes to work

- Direct, informal, short replies. Back-and-forth. No fluff.
- **Mockup first** for anything visual, then build. A rendered screenshot counts as a mockup.
- One screen, little scrolling, coloured blocks. Low upkeep; nothing gimmicky.
- Australian English in all child-facing text (Mum, doona, footpath, lollies, bin).
- Trauma-informed: no negative feedback on the child screen, effort over accuracy. One photo (parents arguing at breakfast) was left out on purpose.
- She said the first ten mockups "all look very AI". Don't offer palette swaps of one template. Render and look before showing anything.
- She reads everything, so say plainly what is unchecked or a guess.

## The six levels

| Level | Bank | Items | Notes |
|---|---|---|---|
| Pictures | `PICS` in pics.js | 24 photos, 6 questions each | Clues listed under the photo; tap when spotted |
| Pick from 3 | `PICKS` in pick.js, `SB` in sb.js | 23 photos, 38 questions | Three picture cards; scores itself 2/1/0 by tries; optional sentence builder; for autistic children with high support needs |
| Stories | `STORIES` in stories.js | 10 stories, 9 questions each | 5 shorter, 5 longer; heard stories; "Hide text" |
| Texts | `TEXTS` in texts.js | 6 texts, 8 questions each | Older students; Kelso's question sources, clunks, first-sentence predicting |
| Sentences | `CSPIX` in cs.js | 10 photos, 7 roles each | Colourful semantics sentence building, role by role, colour coded; roles switchable per child |
| Passages | `PASSAGES` in passages.js | 11 passages, 96 questions | Bowers-format graded reading comprehension; three-option questions grouped into sections; scores itself 2/1/0 by tries |

Shared across levels:
- **Scoring**: each answer 2 / 1 / 0 with example answers. Inference questions get a separate "How do you know?" score (2 uses a clue, 1 vague, 0 none).
- **Blank levels** 1 to 4 on every question; per-child "Up to Blank n" fades harder ones.
- **Help row**: wait 10 seconds, model a sentence frame, "Gave help" toggle.
- **Sentence levels** 1 to 4 per child (`c.frame`): one word, short sentence, sentence with because, "I see / I know / So I think".
- **Child screen** ("Show to child"): stimulus, big question, Look / Think / Guess, star trail, discreet grey score buttons. No example answers shown.
- **Look / Think / Guess are buttons**, not decoration. Look lights up the clue sentences (or opens the tappable clue chips on a picture), Think shows the "in my head" world-knowledge hint, Guess shows the sentence starter at the child's frame level. Opening Think or Guess sets `help[qIndex]` on the attempt automatically, so "Gave help" is already ticked in the clinician view; she can untick it. One panel open at a time, cleared when the question or story changes.
- **Progress**: table of attempts, bars by question type and Blank level, inference trend, child settings (name, age band, Blank target), Copy summary for notes.
- **Age bands** per child, borrowed from her Mind Your Language app (6 to 8, 9 to 12, teens) plus "Under 6". It only shows a tip; it does not filter content.

## Data model

Per child, one db doc at `data/users/<uid>/<childId>`:

```
{id, name, notes, band, blank, frame, created,
 attempts:[{id, date:"YYYY-MM-DD", storyId, scores:{qIndex:0|1|2}, why:{qIndex:0|1|2}, help:{qIndex:true}, found:[clueIndex], listen, reads}]}
```

- `storyId` is the bank item id (`p-…` pictures, `k-…` pick, `t-…` texts, `x-…` passages, bare ids for stories).
- Passage attempts also carry `extra:{ask:true,write:true}` for the two Bowers extension tasks, and use `reads` for the three readings.
- Sentence (colourful semantics) attempts score by role: `scores` is keyed by the role's index in `ROLES`, and `a.roles` records which roles were switched on. `c.cs` is the child's role set (default who, doing, what).
- Pick attempts with the sentence builder on use `why:{qIndex}` for the reason card and `read:{qIndex:true}` for level 1. `c.sb` (0 to 4) is the child's sentence-builder level.
- **Scores are keyed by question index. Only ever append questions to an item; never reorder or delete, or saved scores point at the wrong question.**
- With no db (preview, signed out) the app runs in example mode with "Mia (example)" and saves nothing.

## Where everything lives

The live artifact serves one built `index.html` plus `pics/*.jpg`. The source is also published in the artifact under `src/` so a new session can fetch it with `read_file`:

- `src/stories.js`, `src/pics.js`, `src/texts.js`, `src/pick.js`, `src/sb.js`, `src/cs.js`, `src/passages.js`: content banks
- `src/logic.js`: state, storage, tallies, sentence frames, summary text
- `src/views.js`: render functions (rail, sessionView, pickStage, kidView, progressView)
- `src/events.js`: click and change handlers
- `src/page.css`: all styles and tokens
- `src/build.txt`: the Python build script (concatenates the above into index.html; save it as build.py)
- `src/fonts.css` is not published (large base64). The fonts are Onest 400/500/600 from `@fontsource/onest`, embedded as data URIs; rebuild that file with npm if needed.

In the session that wrote this, the working folder is `/home/claude/clue8`.

To change the app: edit the source, run the build, screenshot with Playwright from `file://` (wait 10.4 s: the app waits 10 s for the db before falling back to example mode), run the Hallmark linter (`sloplint.mjs index.html --scope app`), then `publish_files` with the current `base_version` from `get_artifact`.

## Home practice (what a parent sees)

She wanted a homework version families could use without seeing clinical data, and a toggle top right.

- `user.isOwner()` at boot decides it. Pei-Pei gets the clinical app with a **Home practice** button in the topbar; anyone she shares the link with lands straight in the home view with `S.hlock` set and no way out of it.
- The home view is its own shell: app name, the six activity chips, the shelf, and the child-facing stage for that level. No child selector, no Add child, no Progress, no score buttons, no Copy summary, no notes, no Blank levels. A test asserts all of those are absent.
- **Nothing is saved.** The home client is a throwaway `homeKid()` whose id is "home"; `persist()` already returns early unless `S.mode==="live"`, so a parent's taps never reach the db and never touch a real child's record.
- Look / Think / Guess still work for the child, and a green "If they get stuck" panel gives the parent the model answer (`q.ex[0]`) on demand.
- The Sentences mode row (Build, Silly Mix, Sorting, Find Words, Fill Gaps) **is** shown at home — `(full && !HV())` — because that is the part families will actually enjoy. The role chips stay hidden; they are a clinical setting.

**Why the photos stay off GitHub but go to parents**: the Speechy Musings pack is licensed to her and her caseload. Sharing the artifact link with a client family is her caseload using it. A public repo would publish the pack to the world, so `pics/*.jpg` is gitignored.

## Shell

The left rail is icons only, 64px wide: the wordmark, Session, Progress. Everything else moved to the top of the main panel — the app name and the six level chips on one row, the child selector and Add child on the right, then a horizontally scrolling shelf of story chips with their last-done dates. She asked for this from an early mockup ("dusty teal") because the old 244px list rail squeezed the content. Below 64rem the rail becomes a horizontal icon strip across the top and the rest stacks.

## Look

Pastel blocks on off-white with a light rail, from a tablet dashboard screenshot she shared (she picked "look 10"). Onest throughout. Black and white pill buttons. Blue question block, pink "in the story", yellow "in my head", green/yellow/pink for 2/1/0. Tone-on-tone star, cross and triangle shapes in block corners. Tokens are at the top of page.css; no literal colours below them.

## Where the content came from

- **All stories, texts, clues, questions and example answers are original.** Nothing is copied from her resources.
- **Photos** are from her purchased Speechy Musings "Inferencing and Predicting Using Real Pictures" pack (100 photos, 24 used). The licence is for her and her caseload, so the artifact must stay private. 76 photos remain unused.
- **Icons** in Pick from 3 (nine faces, eight places) are original SVG drawings.
- Frameworks used: Dawes et al. 2019 and Dawes' Oral Inferential Comprehension Intervention (0/1/2 scale, literal vs inferential, why follow-ups, scaffolds, question types), Kelso (In the Book / In my Head, detective, visualising, predicting, click and clunk, fix-ups, four question sources), CUBED-3 (reason scoring), Language Disorder Australia sheets (Blank levels, social clue types), Speechy Musings (look, think, infer).

## What has not been checked

- Everything was tested in example mode on desktop, plus a 1000px and a phone width for some screens. Nothing has been verified against her real saved children.
- The three information texts (magpies, rip currents, sleep and screens) were written from general knowledge. She has been asked to read them before use.
- Blank level for feelings questions (3) is a judgment call; her sheet doesn't list them.
- Story and text difficulty is unlevelled.
- Pick from 3 scores land in the same Progress charts as open answers.
- The Texts session screen is about 990px tall, so it scrolls on a laptop.

## The Passages level (Bowers format), built

She asked for this and it is now live as a fifth level, beside Texts rather than replacing it. **Flag this choice to her**: Texts (Kelso question sources, clunks, listening) and Passages (graded reading comprehension, multiple choice) do different jobs, but she may still want one of them gone.

**The constraint**: her Bowers PDFs are Internet Archive scans of copyrighted LinguiSystems books. Nothing is copied. The format only was taken, and every passage, question, option, "ask me" line and writing prompt in `passages.js` is original, written in Australian English. Keep it that way.

**The format taken from the books** (read as page images; the PDF text layer is garbled):
- A short passage graded by Flesch-Kincaid: passages 1 to 3 at grade 2.0 to 2.9, 4 to 7 at 3.0 to 3.9, 8 to 11 at 4.0 to 4.9.
- Eight questions for the shorter passages, nine for the rest, in sections: Main Idea and Details, Vocabulary and Semantics, then the passage's focus skill.
- A true/false question in the nine-question passages.
- "Ask me a question about …", then a writing prompt.
- Three readings before the questions.

**What was written**: 11 passages, each checked with `/home/claude/bow/fk.py` (calibrated against the publisher's own grade-4.1 passage, which it scored 4.14):

| Passage | Grade | Focus skill |
|---|---|---|
| The lost jumper | 2.5 | Characters and actions |
| Nan's chooks | 2.6 | Making inferences |
| The wobbly tooth | 2.8 | Characters and actions |
| Bin night | 3.2 | Making inferences |
| Cane toads | 3.5 | Making inferences |
| Tuckshop Friday | 3.6 | Characters and actions |
| The garage band | 3.8 | Figurative language |
| The last leg | 4.0 | Figurative language |
| Bogged | 4.4 | Characters and actions |
| The busker | 4.5 | Figurative language |
| More than sunscreen | 4.6 | Making inferences |

Correct answers are spread evenly across the three positions (29 / 30 / 29), so a child cannot pass by always picking (a).

**How it works in the app**:
- Scoring reuses the Pick from 3 mechanic: first try 2, second try 1, after that 0, scored automatically. "Clear this answer" undoes it.
- Section tabs filter the question nav and show answered counts; the tally line shows points per section.
- The source sentences light up in the passage as soon as a question is answered, right or wrong, in both the clinician and child views — the teaching moment is showing where the answer lived. Before it is answered, the clinician can still reveal them with "Show them"; that button is replaced by "Clear this answer" once scored.
- Each question is tagged with one of the app's own question types (`main`, `literal`, `word`, `why`, `think`) and a Blank level, so Passages feeds the same Progress charts and Copy summary as every other level. The whole focus section takes one type per passage, set by `FOCUS_T` at the bottom of `passages.js`.
- `**bold**` inside a question or option is rendered (`qtext` in views.js); the vocabulary questions use it to mark the target phrase.
- Child screen: the passage, the question, three big option cards, star trail, "Next question".

**Not done yet**: no pictures with the passages (the books have one per story), and she has not seen the built level — the only thing she has seen is `bowers-style-mockup.png`.

## The Sentences level (colourful semantics), built

She asked for this after the Pick from 3 sentence builder: "the sentence builder can also do places time etc think colourful semantics". It is its own level, so the Pick from 3 builder stays as it is for feelings and reasons.

**Roles and colours** (`ROLES` in cs.js, the usual colourful semantics scheme):

| Role | Colour | Example |
|---|---|---|
| who | orange | The girl |
| doing | yellow | is rolling |
| what like | teal | the sticky |
| what | green | dough |
| where | blue | in the kitchen |
| when | purple | in the morning |
| why | pink | because they are making bread |

Roles are toggled per child on chips in the header (`c.cs`, saved). Default is who, doing, what — colourful semantics levels 1 to 3 — so a child can grow into the rest.

**Two orders, on purpose.** The sentence reads adjective before noun ("the sticky dough"), but the questions ask the noun first and then describe it ("What is she rolling?" then "What is the dough like?"), which is how it is taught. `ROLES` is the display order, `CS_ASK` the asking order. In the strip the what-like tile carries the article ("the sticky") and the what tile carries the bare noun ("dough") so the tiles read straight across.

**Content**: 10 photos chosen for a clear who-doing-what, each with all seven roles and three picture cards per role (210 cards). Correct answers sit 23 / 23 / 24 across the three positions. Photos are from her purchased pack, resized to 1000x667 as `pics/cs-*.jpg`.

**Icons**: 52 more in cs.js, same line style: people (child, children, grownup, teacher, baby, family), verbs (rolling, washing, swimming, flying, painting, reading, building, sorting, kicking, walking, eating, sleeping, running), things, adjectives (sticky, wet, muddy, big, little, new, empty, round, square), places (kitchen, pool, driveway, garden) and times (morning, night, bedtime, afterschool, weekend, lunchtime, holidays). Every icon was rendered to a contact sheet and checked before wiring; several were redrawn because they did not read.

**How it works**: one role at a time, three cards, first try 2, second 1, then 0, same mechanic as Pick from 3. Tiles fill in as they go; when the last active role is answered the tiles resolve into the plain sentence on a green block. "Start again" clears the attempt. Each role is also tagged with one of the app's own question types and a Blank level (`CS_T`) — who/doing/what are literal at Blank 1, what like is word meaning at 2, where and when are where-and-when at 2 and 3, why is why at 4 — so the level feeds the existing Progress charts and summary.

**Five activities on the same ten photos** (`CM` in cs.js, `S.cm`, mode row under the header; the child view hides the row). She asked for these after trying the Therapy Box Colourful Semantics app and liking how simplified it is. The activity shapes are generic to the approach — everything here is built from our own photos, wording and drawings.

| Mode | What happens | Scored |
|---|---|---|
| Build | Pick the right card for each role, one at a time. The original. | Yes, into Progress |
| Silly Mix | Its own card set: 18 original characters (ten Australian animals, plus a princess, dragon, teacher, robot, pirate, superhero, unicorn and wizard), silly verbs and objects with faces, in colour. Drawn with real detail at her request — fur and feather lines, claws, eye highlights, inner ears — not flat pictograms.

**One role, one job.** No card carries a word that belongs to another role: the who cards are "the possum", not "the grumpy possum", and the what cards are "a sock", not "a stinky sock". Those adjectives moved into the silly `like` pool (stinky, wobbly, soggy, squishy, bouncy, tickly, giggly, cheeky) where the child picks them on a teal card. Keep it that way — a pre-adjectived noun both muddles the role teaching and produces "a sticky stinky sock" when what-like is on. Drawn for this mode only, so the teaching modes stay calm. The sentence goes daft ("The dog is flying the big ball at school"). Verb agreement is recomputed from the chosen who, and "a" becomes "an" before a vowel. | No |
| Sorting | One card per role, jumbled; tap a card then tap its box. Wrong box is refused with a toast. | No |
| Find Words | A rack of highlighter pens, one per role. The child picks up a pen, then taps the part of the sentence it matches, so they decide the role rather than being told which to hunt for. Wrong pen is refused by name ("that is not the where"). Pens drawn in cs.js as `PEN(role)`. | No |
| Fill Gaps | One role blanked out; the child types it. Accepts the full phrase or its last words ("kitchen" for "in the kitchen"). "Show me" reveals it. | No |

Only Build writes an attempt — the other four are practice, so the data model and Progress stay as they were. Tap-to-place throughout, by her choice: fewer motor demands than dragging and it works on a trackpad.

**Drawing notes**: face-on reads far better than profile at card size. The unicorn and dragon both failed twice as side profiles and only worked once rebuilt from overlapping primitives (the koala, possum and wombat worked first time for the same reason). Always render a contact sheet and look at it before wiring anything up.

**On characters**: she asked for cards like the Paw Patrol colourful semantics worksheet she uses. Those characters are Spin Master's, and this app is a shareable live link, so the cast in `SILLY_SET` is entirely original. Keep it that way. The Widgit pack in her files is licensed too — the tinted-card-per-role format is fine to echo, the symbols are not.

**Still open**: ten photos is thin for a level she will use weekly; there are another 90 candidates in the pack. She has not used any of this with a child yet.

## The sentence builder (Pick from 3), built

For low-verbal autistic children: once the child picks the right card, the sentence is built tile by tile.

**The frame**: `[who] [verb] [answer] [link] [reason].`
- Feelings and the one "what does it want" question use **because**: "The boy feels happy because he has lots of coins."
- Place questions use **I know because I can see**: "They are at school. I know because I can see desks in rows." The claim and the evidence stay separate, and every question now practises *because*. (The first build used a bare "I can see" on the grounds that a place has no cause; she asked for the connective back, and she is right — this is the epistemic *because*, as in "he's home, because his car is in the driveway".)

**Content**: `sb.js` holds one entry per photo, one object per question, in the same order as `PICKS`: `w` (who), `vb` (the verb, written out so there are no agreement bugs), `ans` (the answer phrase once picked), `lk` (the link word), `r` (three reason cards), `a` (the right one). All 38 questions are covered. Correct reasons sit 13 / 13 / 12 across the three positions. Reason wording is drawn from what is actually visible in each photo, using the same clue lines as the Pictures level.

**Icons**: 20 new ones in `sb.js` (`Object.assign(PIC, …)`), same line style as the feeling and place icons: coins, couch, desk, cake, tv, tissue, trumpet, paper, bike, trophy, box, game, dog, pinata, handup, bubble, bag, book, backpack, map. Existing icons cover the rest (beach for sand, bush for trees, and so on).

**The five levels** (`c.sb`, a select in the Pick from 3 header and in Progress > Child):

| `c.sb` | Name | What happens |
|---|---|---|
| 0 | Off | Pick from 3 exactly as it was. Default for every child. |
| 1 | Read it together | Whole sentence shown complete, no cards. "We read it together" marks it done. Nothing scored. |
| 2 | Pick the feeling | The usual card pick; the reason is already in the strip to read together. |
| 3 | Pick the reason | The answer is already in the strip; the three cards are the reasons. |
| 4 | Feeling and reason | Cards are the feelings, then swap to the reasons. Two picks. |

**The finished sentence**: the tiles stay up, and once every slot is filled the whole sentence arrives *below* the Next button, word by word, blurring in out of a soft green-blue-pink haze (`dreamy()` in views.js, `.said` in page.css). Her words for it: "like the kids said it and it unlocks the whole sentence — they are not just building blocks." The tiles are the scaffold; the sentence is what the child gets to keep. `sbSentence()` builds the string and handles the two frames ("… because …" inline, "… . I know because I can see …" as a second sentence). The Sentences level uses the same `.said` treatment via `csWords()`. Both have a `prefers-reduced-motion` fallback that shows the sentence at once.

**Do not make the reveal restart-on-render.** The app re-renders on every save, and in a live account the db snapshot fires a second render right behind it, so an animation keyed to element creation either blinks (restart) or is cut off before it is seen (both happened and both were reported). `dreamy()` stamps `--el` with the milliseconds elapsed since that sentence first appeared, and the CSS uses `animation-delay: calc(var(--i)*110ms - var(--el))` with `animation-fill-mode: both`, so a rebuilt element picks the animation up exactly where it was. `lastSaid`/`saidAt` in views.js hold the state; `resetStory()` clears them.

**Scoring**: the card pick goes to `scores` as before; the reason pick goes to `why` (first try 2, second 1, after that 0), so it lands in the existing "Reasons" bar in Progress and the reason line in the summary with no extra plumbing. At levels 1 and 3 no `scores` entry is written, so those questions contribute nothing to right there / inferences — only reasons. `pickDone(c,st,a,i)` in logic.js decides when a question is finished at each level; the trail, the Next button and `pnext` all use it.

**Still open**: she has not used it with a child yet. The per-child sentence levels 1 to 4 (`c.frame`, spoken sentence starters) are a different thing and still exist — worth checking with her whether both earn their place.

## Other open threads

- **Drawn pictures**: she wants a drawn picture set as well as photos. One sample scene exists (rainy day, in the old "DTTC + Inferencing mockups" canvas, slug `31baeb43-…`). She has not confirmed the style.
- **More photos**: 76 left in the pack.
- **Stop-and-ask mode** for Stories (questions pinned to sentences), offered but not asked for.
- **Clinic Tools portal**: add a link to Clue Detectives (portal slug `c6c38b4d-…`).
- **Question-source chart** in Progress for Texts: tagged, not charted.
- **Mind Your Language** is her separate assessment and planning app; agreed to keep the two apart, possibly with a link from a goal.
