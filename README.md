# Chocolate Map

A map of cacao farms and chocolate makers, and a table of the bars in my collection.

Live at https://cacaomap.com

## Map (`map.html`)

- Green pins are farms, orange pins are makers. Both come from `data/pins.json`; edit that file to add, change or remove one.
- Brown numbered squares are origins of bars in my collection. The number is how many bars come from there.
- A farm pin links to the bars in the collection from that origin; a maker pin links to that maker's bars.
  The matching is done by `PIN_ORIGIN_KEYS` and `PIN_BRANDS` in `scripts/build_collection.py`.

## Collection (`index.html`, the home page)

Opens on the **wall**: one tile per bar (wrapper photo, name, maker · cacao % · copies as `3x`, tasting notes), grouped by the "Filed by" select: origin country (no merging; bars with no country go under "Origin not stated", blends under "Blends and multiple origins"), maker, flavor family, or one list by most copies. Each group shows 8 bars; a linked remaining count beside the group name expands it in place, and "Show fewer" collapses it. Flavor family is the Flavor Profile quadrant (or the Chocolatey centre) most of a bar's notes fall in, using the same matcher as that page (`flavours.js`); a tie goes to the family of the note listed first. The Wall / Table switch keeps the search and filters; `?view=table` and `?by=maker|family|copies` set them from a link.

### Table view

One row per bar, most copies first, with the same columns as `chocolatelist_processed.xlsx`; the Copies column counts copies owned. Each column header has a filter menu. Click a row for photos and all fields.

URL parameters: `?bar=<id>` opens a bar (on the map, it puts that bar and its farm and maker pins at the top of the sidebar), `?place=<map place>` filters to a collection origin, `?pin=<pin id>` filters to the bars linked to a map pin.

`collection.html` redirects to the home page so old links keep working.

## Flavor Profile (`flavour-map.html`, nav label "Flavor Profile")

Bars placed on a flavour map laid out after the IICCT Flavour Projection map (four quadrants around Chocolatey), from their printed or published tasting notes (`Tasting notes (EN)`). The words that count as each point are `NODES` in the page. Click a point or a quadrant name to list the bars, and a bar in the list to show it on the map (its "Open in Collection" link goes to the table); `?bar=<id>` shows one bar's notes. `wheel.html`, the old tasting wheel, now redirects here.

## Wiki (`makers.html`, nav label "Wiki")

A bubble-and-line graph of what the IICCT Level 2 course said about chocolate makers. Orange bubbles are makers, teal ones are topics (cocoa butter, roasting, sourcing…); each line holds the notes linking them, and dashed yellow lines are makers the class compared directly. Click a maker for everything said about it, a topic to compare makers on it, or a line for the notes behind it; `?n=m:<maker>` or `?n=c:<topic>` opens one. The notes are `data/maker_facts.json` (paraphrased from the class transcripts, with recording, timestamp and speaker). A maker with bars in the collection links to them with `./?brand=<Brand>`.

## Favorites and black and white

Favorites are single bars, listed in `FAVORITE_BARS` (♥; `FAVORITE_BRANDS` (★) is kept but empty) in `index.html` and `flavour-map.html`. My brand preference order is `BRAND_ORDER` in `index.html` (best first): it orders the maker groups on the wall ("Filed by → Maker") and the Brand values in the table's Brand filter menu; brands not listed follow, by number of bars then name. When a bar has several copies, the first one in the spreadsheet supplies the photos shown by default. The black-and-white version is `bw.css`, switched by `theme.js` and remembered per browser (`?bw=1` / `?bw=0` force it on / off; black and white is the default). It changes the page around the map and the wheel, which both stay in color.

## Updating the collection

1. Update `~/Desktop/chocolate_tasting/chocolate_collection.csv`.
2. Run `python3 scripts/build_collection.py` from the repo root. It writes `data/collection.json` and web-size photos to `collection/img` and `collection/thumb`.
3. Commit and push.

## Bars tried once

Bars I tasted once but don't own (the IICCT Level 2 course kit) are in `~/Desktop/chocolate_tasting/tried_once.json`, with the same fields as the spreadsheet plus `Course sample` and `Course notes`; their photos (maker or shop product photos, see `Photo source`) are in `~/Desktop/chocolate_tasting/tried_once_photos/<slug>/`. The build adds them with `"Status": "Tried once"` (0 copies owned); the pages list them like any other bar, with no separate category.

My own IICCT profiles of these bars (exported from Seventy%) live in `~/Desktop/chocolate_tasting/seventy_profiles/`: `profiles.json` holds, per kit number, the name, batch, my score, the class average, and the flavour and off-flavour points with intensity 1–5 (read off the profile charts). `apply.py` merges them into `tried_once.json` as `My profile`, `My off-flavours`, `My score`, `Group score`, `IICCT kit no.` and `Batch / best before`. `profile.js` draws them the way Seventy% does (flavour map above the defect map, blob area doubling per intensity step); the Collection detail panel and the Flavour Map show the chart, and the Flavour Map places these bars by my profile instead of the maker's notes.

The script re-encodes every photo, which drops all metadata. The original iPhone photos contain GPS coordinates, so never commit them.

Map coordinates are approximate: each bar's printed origin is matched to a farm, region or country (`PLACES` in the script). Bars with no printed origin are only in the table.

## Run locally

Serve the folder over http, for example `python3 -m http.server`, and open http://localhost:8000. Opening the pages as a file won't load the data.

## Pin sources

- [SOMA farms & origins](https://www.somachocolate.com/pages/farms-and-origins)
- [Castronovo Chocolate](https://www.castronovochocolate.com/)
- [BOHO Chocolate](https://bohochocolate.com/about)
- [Heirloom Cacao Preservation Fund](https://www.hcpcacao.org/)

## Opinions

`opinions.html` shows `opinions.md`. Edit the Markdown file (headings, paragraphs, `-` lists, **bold**, *italic*, [links](url)); the page needs no changes.
