# Authoring

How to add something to this site and have it show up everywhere it should.

The rule the whole repo is built on: **the folder a file lives in decides what
it is, how it renders, what URL it gets, and which index pages list it.** You
never hand-edit a list of links. Write front matter; the indexes regenerate.

---

## The four shelves

| Folder | What belongs there | URL | Rendered as |
| --- | --- | --- | --- |
| `_articles/` | Standalone essays, blog posts, field guides — one sitting, start to finish | `/articles/<slug>/` | Reading page with an auto sidebar table of contents |
| `_books/` | Multi-chapter works that need a reading path | `/books/<book>/` + `/books/<book>/<chapter>/` | Landing page with contents, chapters with sidebar + prev/next |
| `_references/` | Lookup material — catalogues, cookbooks, maps you dip into | `/references/<slug>/` | Same reading page as articles |
| `_sheets/` | Print-ready one-pagers | `/sheets/<slug>/` (landing) + `/sheets/<slug>.html` (the sheet itself) | Landing page describing the sheet, with a live preview |

Pick by **how it is read**, not by subject:

- Read once, top to bottom → **article**
- Read in order over several sittings → **book**
- Consulted, not read → **reference**
- Printed → **sheet**

Everything on every shelf also appears automatically on `/library/` (searchable
and filterable) and on `/topics/` (grouped by tag).

---

## Scaffolding

Do not hand-write front matter. `bin/new` writes the correct block for you:

```bash
bin/new article   "Why Retries Make Outages Worse"
bin/new reference "Consistency Models Catalogue"
bin/new sheet     "Caching Cheatsheet"
bin/new book      "The RDD Book"
bin/new chapter   the-rdd-book "What an RDD Actually Is"
```

Slugs come from the title, so `"The RDD Book"` → `the-rdd-book`, and that slug
is the book id you pass to `bin/new chapter`.

Each scaffold starts with `draft: true`. A draft still builds locally so you can
read it, but it is hidden from every index — the home page, the shelf, the
library and the topics page. **Delete the `draft: true` line to publish.**

---

## Front matter reference

### Every document

| Key | Required | Notes |
| --- | --- | --- |
| `title` | yes | Rendered as the page's `<h1>`. Do **not** repeat it as a `#` heading in the body — start body headings at `##`. |
| `description` | yes | Two or three lines. Shows on cards, in the library, and in link previews. Write it for someone deciding whether to click. |
| `date` | yes | `YYYY-MM-DD`. Drives "Recently added" and article ordering. |
| `subtitle` | no | One line under the title. |
| `tags` | recommended | A list. Anything tagged appears under that tag on `/topics/` and gets a filter chip on `/library/`. Reuse existing tags — check `/topics/` first. |
| `status` | no | Free text, e.g. `living document`, `in progress`. Shown in the meta line. |
| `draft` | no | `true` hides it from every index. |
| `redirect_from` | no | A list of old paths to keep alive after a rename. |

### Books

The landing page is `_books/<slug>.md`; the chapters live in `_books/<slug>/`.

```yaml
# _books/the-rdd-book.md
---
layout: book          # required
kind: book            # required — this is what makes it a landing page, not a chapter
book: the-rdd-book    # required — must match the filename
title: The RDD Book
description: >-
  ...
date: 2026-07-31
---
```

```yaml
# _books/the-rdd-book/what-an-rdd-actually-is.md
---
book: the-rdd-book                  # required — must match the folder name
order: 3                            # required — decides reading order and the chapter number
title: What an RDD Actually Is
summary: One line shown in the table of contents.
part: Part I — Foundations          # optional — groups chapters under a heading
---
```

Order comes from `order:`, not from the filename, so you can insert a chapter
without renumbering URLs. `bin/new chapter` picks the next free number for you.

### Sheets

A sheet is two files: the standalone HTML, served untouched, and a markdown
landing page that describes it.

```yaml
# _sheets/caching-cheatsheet.md
---
title: Caching Cheatsheet
description: >-
  ...
date: 2026-07-31
file: /sheets/caching-cheatsheet.html   # required — the actual sheet
format: A4 portrait, one page           # shown on the card
print_note: Print at 100% scale with background graphics enabled.
sections: [Write strategies, Eviction, Invalidation]
---
```

The site never wraps or restyles the sheet — style it however you like inside
`sheets/*.html`. `bin/doctor` fails the build if `file:` points at something
that does not exist, and warns about sheet HTML no landing page links to.

---

## Renaming and moving

Changing a filename changes the URL. Keep the old one working:

```yaml
redirect_from:
  - /articles/the-old-slug/
```

`jekyll-redirect-from` generates a redirect page at the old path. The old
`/docs/*` URLs from before this restructure are kept alive that way.

---

## Before you commit

```bash
bin/doctor      # front matter is complete and consistent
bundle exec jekyll build
bin/linkcheck   # no internal link points at a page that does not exist
```

CI runs all three on every push and pull request.

---

## Adding a whole new shelf

Rare, but it is two edits in `_config.yml` plus one index page:

1. Add the collection under `collections:` with `output: true` and a permalink.
2. Add a `defaults:` entry giving it a `layout:` and a `kind:`.
3. Add an entry to `shelves:` (`key`, `kind`, `title`, `slug`, `blurb`, `icon`) —
   this is what puts it in the header nav, on the home page and in the library.
4. Add the label to `_data/kinds.yml`.
5. Create `<slug>/index.md` with `layout: shelf` and `shelf: <key>`.
