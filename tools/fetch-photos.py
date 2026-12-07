#!/usr/bin/env python3
"""Fetch colourful semantics scene photos from Pexels.

Needs nothing installed: plain Python 3, which macOS already has.

    export PEXELS_API_KEY=xxxxxxxx          # free from pexels.com/api
    python3 tools/fetch-photos.py           # fetch everything still missing
    python3 tools/fetch-photos.py --redo milk   # not happy with one? next candidate
    python3 tools/fetch-photos.py --list    # what have I got

Photos land in pics/<slug>.jpg, where the slug is exactly the filename the
app asks for. The app crops them to 3:2 itself, so nothing is resized here.
"""
import argparse, json, os, pathlib, sys, urllib.parse, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
PICS = ROOT / "pics"
LIST = ROOT / "tools" / "photo-list.txt"
STATE = ROOT / "tools" / ".photo-state.json"
CREDITS = ROOT / "tools" / "photo-credits.tsv"
API = "https://api.pexels.com/v1/search"


def die(msg):
    print(msg, file=sys.stderr)
    sys.exit(1)


def read_list():
    if not LIST.exists():
        die(f"No {LIST.relative_to(ROOT)}. One line per scene: slug: search words")
    out = []
    for n, line in enumerate(LIST.read_text(encoding="utf-8").splitlines(), 1):
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        if ":" not in line:
            die(f"{LIST.name} line {n}: expected 'slug: search words', got {line!r}")
        slug, query = line.split(":", 1)
        slug, query = slug.strip(), query.strip()
        if not slug or not query:
            die(f"{LIST.name} line {n}: slug and query must both be present")
        out.append((slug, query))
    return out


def load(path, default):
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return default


def search(key, query, want):
    """Return up to `want` landscape photos for a query."""
    url = f"{API}?" + urllib.parse.urlencode(
        {"query": query, "orientation": "landscape", "per_page": max(want, 1), "size": "medium"}
    )
    req = urllib.request.Request(url, headers={"Authorization": key})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return json.load(r).get("photos", [])
    except urllib.error.HTTPError as e:
        if e.code == 401:
            die("Pexels rejected the key. Check PEXELS_API_KEY.")
        if e.code == 429:
            die("Pexels rate limit reached. Wait an hour and run it again; "
                "what you already have is kept.")
        die(f"Pexels returned HTTP {e.code} for {query!r}")
    except urllib.error.URLError as e:
        die(f"Could not reach Pexels: {e.reason}")


def download(photo, dest):
    src = photo["src"]
    url = src.get("large2x") or src.get("large") or src["original"]
    with urllib.request.urlopen(url, timeout=60) as r:
        data = r.read()
    if len(data) < 5000:
        return False
    dest.write_bytes(data)
    return True


def write_credits(state):
    rows = ["slug\tphotographer\tsource"]
    for slug in sorted(state):
        e = state[slug]
        rows.append(f"{slug}\t{e.get('photographer','')}\t{e.get('url','')}")
    CREDITS.write_text("\n".join(rows) + "\n", encoding="utf-8")


def main():
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--redo", metavar="SLUG", help="replace one photo with the next candidate")
    ap.add_argument("--list", action="store_true", help="show what is already downloaded")
    ap.add_argument("--missing", action="store_true",
                    help="photos the app asks for that this list does not cover")
    args = ap.parse_args()

    scenes = read_list()
    state = load(STATE, {})

    if args.missing:
        import re
        want = set()
        for f in sorted((ROOT / "src").glob("*.js")):
            want |= set(re.findall(r"pics/([\w-]+)\.jpg", f.read_text(encoding="utf-8")))
        listed = {s for s, _ in scenes}
        for slug in sorted(want - listed):
            print(f"not in photo-list.txt: {slug}")
        for slug in sorted(listed - want):
            print(f"listed but unused by the app: {slug}")
        here = {p.stem for p in PICS.glob("*.jpg")} if PICS.exists() else set()
        print(f"\n{len(want)} wanted by the app, {len(want & here)} present, "
              f"{len(want - here)} still to fetch.")
        return

    if args.list:
        for slug, query in scenes:
            f = PICS / f"{slug}.jpg"
            who = state.get(slug, {}).get("photographer", "")
            mark = "yes" if f.exists() else " - "
            print(f"{mark}  {slug:<14} {query:<34} {who}")
        return

    key = os.environ.get("PEXELS_API_KEY", "").strip()
    if not key:
        die("Set PEXELS_API_KEY first. A key is free from https://www.pexels.com/api/\n"
            "  export PEXELS_API_KEY=your_key_here")

    PICS.mkdir(exist_ok=True)

    if args.redo:
        match = [s for s in scenes if s[0] == args.redo]
        if not match:
            die(f"{args.redo!r} is not in {LIST.name}. Run --list to see the slugs.")
        todo, skip = match, 0
        skip = state.get(args.redo, {}).get("rank", 0) + 1
    else:
        todo = [(s, q) for s, q in scenes if not (PICS / f"{s}.jpg").exists()]
        skip = 0
        if not todo:
            print("Everything in photo-list.txt is already downloaded. "
                  "Use --redo SLUG to swap one out.")
            return

    got = failed = 0
    for slug, query in todo:
        want = skip + 1
        photos = search(key, query, min(want + 4, 15))
        if len(photos) <= skip:
            print(f"  -  {slug}: no more results for {query!r}")
            failed += 1
            continue
        photo = photos[skip]
        dest = PICS / f"{slug}.jpg"
        try:
            ok = download(photo, dest)
        except Exception as e:  # noqa: BLE001 - one bad photo shouldn't stop the run
            print(f"  -  {slug}: download failed ({e})")
            failed += 1
            continue
        if not ok:
            print(f"  -  {slug}: file came back too small, skipped")
            failed += 1
            continue
        state[slug] = {"photographer": photo.get("photographer", ""),
                       "url": photo.get("url", ""),
                       "query": query, "rank": skip}
        got += 1
        print(f" yes {slug:<14} {photo.get('photographer','')}")

    STATE.write_text(json.dumps(state, indent=1, sort_keys=True), encoding="utf-8")
    write_credits(state)
    print(f"\n{got} downloaded, {failed} missed. Credits in {CREDITS.relative_to(ROOT)}.")
    if got:
        print("Send the pics/ folder to Claude and ask for the role cards.")


if __name__ == "__main__":
    try:
        main()
    except BrokenPipeError:   # piping into head/less closes the pipe early
        os._exit(0)
    except KeyboardInterrupt:
        print("\nstopped; what was already downloaded is kept")
        sys.exit(130)
