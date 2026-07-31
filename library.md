---
layout: page
title: Library
subtitle: Everything on the site in one place. Filter by type, topic, or text.
permalink: /library/
wide: true
---

{%- assign books_only = site.books | where: 'kind', 'book' -%}
{%- assign everything = site.articles | concat: site.references | concat: site.sheets | concat: books_only -%}
{%- assign published = everything | where_exp: "d", "d.draft != true" -%}
{%- assign items = published | sort: 'date' | reverse -%}

{%- assign taglist = "" | split: "" -%}
{%- for d in items -%}{%- if d.tags -%}{%- assign taglist = taglist | concat: d.tags -%}{%- endif -%}{%- endfor -%}
{%- assign alltags = taglist | uniq | sort -%}

<div data-library>
  <div class="filters">
    <label class="visually-hidden" for="library-search">Search the library</label>
    <input id="library-search" class="filter-search" type="search" data-filter-search
           placeholder="Search titles, descriptions and topics…" autocomplete="off">

    <div class="chips" role="group" aria-label="Filter by type">
      {%- for shelf in site.shelves -%}
        <button type="button" class="chip" data-filter-chip data-group="kind"
                data-value="{{ shelf.kind }}" aria-pressed="false">{{ shelf.title }}</button>
      {%- endfor -%}
    </div>

    {%- if alltags.size > 0 -%}
    <div class="chips" role="group" aria-label="Filter by topic">
      {%- for t in alltags -%}
        <button type="button" class="chip" data-filter-chip data-group="tag"
                data-value="{{ t }}" aria-pressed="false">{{ t }}</button>
      {%- endfor -%}
    </div>
    {%- endif -%}

    <p class="filter-count" data-filter-count>{{ items | size }} items</p>
  </div>

  <div class="cards">
    {%- for d in items -%}{%- include card.html doc=d -%}{%- endfor -%}
  </div>

  <p class="empty" data-filter-empty hidden>Nothing matches those filters.</p>
</div>
