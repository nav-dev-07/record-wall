# Record Wall

An interactive living-room wall with a shelf of 44 vinyl records. Live at [record-wall.navnisha.tech](https://record-wall.navnisha.tech).

Pull a record from the shelf, drop the needle on it, scratch it, slow it down or speed it up, and drag it back to the shelf when you're done. The black box on the coffee table shuffles.

## How it's built

Everything is in one file, `public/record-wall.html`: plain HTML, CSS and JavaScript with no libraries. Next.js only serves it at `/` (see `next.config.ts`).

Covers and 30-second previews are loaded from Apple's iTunes catalogue. If a preview can't load, a generated groove plays instead.

## Run it

```bash
npm install
npm run dev
```

| Key | Action |
| --- | --- |
| ← → | Browse covers, or change record |
| Space | Play / pause |
| S | Shuffle |
| Esc | Put the record back |
