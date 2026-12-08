# Clue Detective

Inferencing and sentence building for speech therapy sessions, built for my own caseload.

Six levels, all in Australian English, all written from scratch:

- **Pictures** — a photo, clue hunting, and questions about how someone feels and what happens next.
- **Pick from 3** — three picture cards, scored automatically on first or second try. Built for autistic children with high support needs, with an optional sentence builder: once the child picks the card, the sentence assembles tile by tile, then resolves into plain text.
- **Stories** — short stories read aloud, with clue lines, scoring, and example answers at 2, 1 and 0.
- **Texts** — longer texts for older students, with listening mode and first-sentence predicting.
- **Sentences** — colourful semantics. Who, doing, what like, what, where, when and why, each with its own colour, switchable per child. Five activities on the same ten photos: Build, Silly Mix, Sorting, Find Words and Fill Gaps.
- **Passages** — eleven graded passages (Flesch-Kincaid 2.5 to 4.6) with sectioned multiple-choice questions, an "ask me a question" task, and a writing prompt.

Underneath: Blank's Levels of Questioning, Kelso's question sources, and 0/1/2 scoring that rolls up into a per-child progress view and a session summary to paste into notes.

**Home practice.** A parent-facing mode with no scoring, no child list and no progress — just the activities, the question, and a model answer the parent can reveal if the child gets stuck. Nothing a parent does is saved.

## The missing photographs

`pics/` is not in this repository. Those photos come from a commercial pack licensed to my clinic, so they are not published here. Without them, Pictures, Pick from 3 and Sentences show broken images. Stories, Texts and Passages work fully.

To run it with your own images, create `pics/` and supply files matching the names in `src/pics.js`, `src/pick.js` and `src/cs.js`.

## Building

The app is one self-contained HTML file. To rebuild after editing anything in `src/`:

```
cd src && python3 build.py
```

That concatenates the content banks, logic, views and events into `index.html`, with the stylesheet and font inlined.

## Saving

Session data saves per child when the app runs inside Claude, which provides the database. Opened as a plain file, or over GitHub Pages, it falls back to a read-only example child and saves nothing.

## Content and credits

Every story, text, passage, question, example answer and drawing here is original.

The approaches behind it are other people's: colourful semantics is Alison Bryan's, the question levels are Blank's, the question sources are Kelso's, and the passage format follows the Spotlight on Reading Comprehension series (Bowers, Huisingh, Johnson, LoGiudice & Orman). No material from any of them is reproduced in this repository.

The Onest typeface is embedded under the SIL Open Font License — see `OFL.txt`.

## Two ways it runs

Opened on its own, from GitHub Pages or straight off disk, the app starts in
**Home practice**: one row of activities, one row of items, and the activity
itself. No sidebar, no child picker, nothing to set up. A **Clinician view**
button in the corner opens the full version with per-child records if you want
it.

Inside its claude.ai artifact it behaves as before: the clinician gets the full
app, and anyone the link is shared with is held in Home practice with nothing
saved.
