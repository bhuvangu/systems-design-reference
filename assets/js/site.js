/* Systems Design Reference — progressive enhancement only.
   Every page is fully usable with JS disabled. */
(function () {
  "use strict";

  /* ---------------------------------------------------------------
     1. Auto table of contents + heading anchors
     Built from the rendered document, so authors never hand-maintain
     a TOC. h2 and h3 only — deeper nesting is noise in a sidebar.
     --------------------------------------------------------------- */
  function buildToc() {
    var body = document.querySelector("[data-doc-body]");
    var list = document.querySelector("[data-toc-list]");
    if (!body || !list) return;

    var headings = body.querySelectorAll("h2, h3");
    var used = Object.create(null);
    var links = [];

    headings.forEach(function (h) {
      if (!h.id) {
        var base = (h.textContent || "")
          .toLowerCase()
          .replace(/[^\w\s-]/g, "")
          .trim()
          .replace(/\s+/g, "-") || "section";
        var id = base;
        var n = 2;
        while (used[id] || document.getElementById(id)) { id = base + "-" + n++; }
        h.id = id;
      }
      used[h.id] = true;

      var anchor = document.createElement("a");
      anchor.className = "heading-anchor";
      anchor.href = "#" + h.id;
      anchor.setAttribute("aria-label", "Link to this section");
      anchor.textContent = "#";
      h.appendChild(anchor);

      var li = document.createElement("li");
      li.className = "lvl-" + h.tagName.charAt(1);
      var a = document.createElement("a");
      a.href = "#" + h.id;
      a.textContent = (h.textContent || "").replace(/#$/, "").trim();
      li.appendChild(a);
      list.appendChild(li);
      links.push({ el: a, target: h });
    });

    if (!links.length) {
      var toc = document.querySelector("[data-toc]");
      if (toc) toc.hidden = true;
      return;
    }

    /* Scrollspy: highlight the heading currently at the top. */
    if (!("IntersectionObserver" in window)) return;
    var visible = new Map();
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) visible.set(e.target, e.intersectionRatio);
          else visible.delete(e.target);
        });
        var first = null;
        for (var i = 0; i < links.length; i++) {
          if (visible.has(links[i].target)) { first = links[i]; break; }
        }
        links.forEach(function (l) { l.el.classList.toggle("is-active", l === first); });
      },
      { rootMargin: "-80px 0px -70% 0px", threshold: 0 }
    );
    links.forEach(function (l) { observer.observe(l.target); });
  }

  /* ---------------------------------------------------------------
     2. Wide tables scroll inside their own box rather than pushing
     the page sideways.
     --------------------------------------------------------------- */
  function wrapTables() {
    document.querySelectorAll(".prose > table").forEach(function (t) {
      var box = document.createElement("div");
      box.className = "table-scroll";
      t.parentNode.insertBefore(box, t);
      box.appendChild(t);
    });
  }

  /* --------------------------------------------------------------- */
  function printButtons() {
    document.querySelectorAll("[data-print]").forEach(function (b) {
      b.addEventListener("click", function () { window.print(); });
    });
  }

  /* ---------------------------------------------------------------
     3. Library filter: instant client-side search across every card
     already rendered on /library/. No index fetch, no dependency.
     --------------------------------------------------------------- */
  function libraryFilter() {
    var root = document.querySelector("[data-library]");
    if (!root) return;

    var input = root.querySelector("[data-filter-search]");
    var chips = Array.prototype.slice.call(root.querySelectorAll("[data-filter-chip]"));
    var cards = Array.prototype.slice.call(root.querySelectorAll(".card"));
    var count = root.querySelector("[data-filter-count]");
    var empty = root.querySelector("[data-filter-empty]");

    var state = { q: "", kinds: new Set(), tags: new Set() };

    function apply() {
      var shown = 0;
      cards.forEach(function (card) {
        var haystack = card.getAttribute("data-search") || "";
        var kind = card.getAttribute("data-kind") || "";
        var tags = (card.getAttribute("data-tags") || "").split("|");

        var ok = true;
        if (state.q && haystack.indexOf(state.q) === -1) ok = false;
        if (ok && state.kinds.size && !state.kinds.has(kind)) ok = false;
        if (ok && state.tags.size) {
          ok = tags.some(function (t) { return state.tags.has(t); });
        }
        card.hidden = !ok;
        if (ok) shown++;
      });
      if (count) count.textContent = shown + (shown === 1 ? " item" : " items");
      if (empty) empty.hidden = shown !== 0;
    }

    if (input) {
      input.addEventListener("input", function () {
        state.q = input.value.trim().toLowerCase();
        apply();
      });
    }

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        var group = chip.getAttribute("data-group");
        var value = chip.getAttribute("data-value");
        var set = group === "kind" ? state.kinds : state.tags;
        if (set.has(value)) { set.delete(value); chip.setAttribute("aria-pressed", "false"); }
        else { set.add(value); chip.setAttribute("aria-pressed", "true"); }
        apply();
      });
    });

    apply();
  }

  function init() {
    buildToc();
    wrapTables();
    printButtons();
    libraryFilter();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
