# Systems Design Reference

A working library of dense, practitioner-grade material on distributed systems,
resilience and software architecture — published as a browsable GitHub Pages
site.

**Site:** https://bhuvangu.github.io/systems-design-reference/

- [Library](https://bhuvangu.github.io/systems-design-reference/library/) — everything, searchable and filterable
- [Topics](https://bhuvangu.github.io/systems-design-reference/topics/) — everything grouped by tag

## Repository layout

```
.
├── _articles/          essays & field guides      -> /articles/<slug>/
├── _books/             multi-chapter works        -> /books/<book>/<chapter>/
├── _references/        lookup material            -> /references/<slug>/
├── _sheets/            landing pages for sheets   -> /sheets/<slug>/
├── sheets/             the print-ready HTML files -> /sheets/<slug>.html
│
├── articles/ books/ references/ sheets/    shelf index pages
├── library.md  topics.md  index.md         cross-cutting index pages
│
├── _layouts/ _includes/ _data/ assets/     the theme
├── bin/new                                 scaffold new content
├── bin/doctor                              validate front matter
├── bin/linkcheck                           validate internal links in _site
├── _config.yml                             collections, shelves, nav
└── .github/workflows/pages.yml             build, check, deploy
```

The organising rule: **the folder a file lives in decides how it is presented
and where it appears.** Index pages, navigation, the library, the topic pages
and the RSS feed are all generated from front matter — nothing is hand-linked.
See [AUTHORING.md](AUTHORING.md).

## Adding something

```bash
bin/new article   "Why Retries Make Outages Worse"
bin/new book      "The RDD Book"
bin/new chapter   the-rdd-book "What an RDD Actually Is"
bin/new reference "Consistency Models Catalogue"
bin/new sheet     "Caching Cheatsheet"
```

New content starts as `draft: true` — it builds locally but stays out of every
index until you delete that line.

## Running it locally

```bash
bundle install
bundle exec jekyll serve      # http://127.0.0.1:4000/systems-design-reference/
```

Before committing:

```bash
bin/doctor                    # front matter complete and consistent
bundle exec jekyll build
bin/linkcheck                 # no internal link points at a missing page
```

CI runs all three on every push and pull request, then deploys `main` to Pages.

## Publishing

The site is built and deployed by
[`.github/workflows/pages.yml`](.github/workflows/pages.yml).

**One-time setup:** Settings → Pages → *Build and deployment* → **Source:
GitHub Actions**. Once that is set, pushing to `main` publishes; there is no
`gh-pages` branch to maintain by hand.

The site also builds correctly under GitHub's built-in branch Jekyll (only
allowlisted plugins are used), so a branch-based Pages source keeps working if
you prefer it — you just lose the `bin/doctor` and `bin/linkcheck` gates.

## License

[MIT](LICENSE)
