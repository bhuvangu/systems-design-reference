---
layout: page
title: Topics
subtitle: Every tag used across the library, and what sits under it.
permalink: /topics/
wide: true
---

{%- assign books_only = site.books | where: 'kind', 'book' -%}
{%- assign everything = site.articles | concat: site.references | concat: site.sheets | concat: books_only -%}
{%- assign items = everything | where_exp: "d", "d.draft != true" -%}

{%- assign taglist = "" | split: "" -%}
{%- for d in items -%}{%- if d.tags -%}{%- assign taglist = taglist | concat: d.tags -%}{%- endif -%}{%- endfor -%}
{%- assign alltags = taglist | uniq | sort -%}

{%- if alltags.size == 0 -%}
<p class="empty">No topics yet — add a <code>tags:</code> list to a document's front matter.</p>
{%- else -%}

<div class="chips" style="margin-bottom:2rem">
  {%- for t in alltags -%}
    <a class="chip" href="#{{ t | slugify }}">{{ t }}</a>
  {%- endfor -%}
</div>

{%- for t in alltags -%}
  {%- assign matches = items | where_exp: "d", "d.tags contains t" | sort: 'title' -%}
  <section class="topic-block" id="{{ t | slugify }}">
    <h2>{{ t }} <span class="muted">· {{ matches | size }}</span></h2>
    <ul class="topic-list">
      {%- for d in matches -%}
        <li>
          <span class="k">{{ site.data.kinds[d.kind].label }}</span>
          <a href="{{ d.url | relative_url }}">{{ d.title }}</a>
        </li>
      {%- endfor -%}
    </ul>
  </section>
{%- endfor -%}

{%- endif -%}
