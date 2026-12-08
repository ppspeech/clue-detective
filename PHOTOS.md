# Photographs

Photographs under `pics/` that are tracked in this repository come from
[Pexels](https://www.pexels.com/license/). The Pexels licence allows free use,
commercial and non-commercial, with no attribution required, and permits
bundling the photographs inside a product such as this app. It does not permit
redistributing them on another stock photo platform or selling them unaltered.

Credit is not required, but it is recorded anyway, in
`tools/photo-credits.tsv`. That file is written by the fetch script and
currently lists Gustavo Fring, Kampus Production, Alex Green and
Tima Miroshnichenko.

## Fetching more

`tools/fetch-photos.py` downloads scenes from the Pexels API. It needs
nothing installed beyond Python 3, which macOS already has.

    export PEXELS_API_KEY=your_key      # free from https://www.pexels.com/api/
    python3 tools/fetch-photos.py       # fetch everything still missing
    python3 tools/fetch-photos.py --list          # what have I got
    python3 tools/fetch-photos.py --missing       # what the app still wants
    python3 tools/fetch-photos.py --redo cs-milk  # next candidate for one scene

The photos it looks for live in `tools/photo-list.txt`, one per line as
`filename: search words`, where the filename is exactly what the app asks
for. All 38 are listed. Photos are saved to `pics/`; the app crops them to
3:2 itself, so nothing is resized on the way in.

## After a fetch

A fetched photo is not a finished scene. The app's wording describes the
picture it was written for:

- **Sentences** scenes carry seven role cards each ("What is he washing?"
  -> the plate). A new photo needs those seven rewritten.
- **Pictures** scenes carry four clue lines and a set of questions that
  hang on small details, such as hands over ears or a cloth on a forehead.
  A new photo needs all of that rewritten around whatever turned up.

So the order is: fetch, look at what arrived, then rewrite the wording to
match. The fetch is the automatable half.

Every photograph the app uses is now a Pexels one and is in this repository,
so a fresh clone runs with all its pictures. Nothing from the purchased
Speechy Musings pack remains here.
