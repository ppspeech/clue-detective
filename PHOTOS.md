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
    python3 tools/fetch-photos.py --list        # what have I got
    python3 tools/fetch-photos.py --redo milk   # swap one for the next candidate

The scenes it looks for live in `tools/photo-list.txt`, one per line as
`slug: search words`. Edit that file to change the set. Photos are saved as
`pics/cs-<slug>.jpg`; the app crops them to 3:2 itself, so nothing is resized
on the way in.

The remaining scenes in the app use photographs from a commercial pack that is
licensed to the clinician, not to this repository. Those files are excluded by
`.gitignore` and the app shows a broken image in their place. Supply your own
photographs at the paths named in `src/cs.js`, `src/pics.js`, `src/stories.js`
and `src/texts.js` to fill them in.
