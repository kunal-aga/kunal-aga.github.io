(() => {
  const S = window.SITE;
  const el = (tag, attrs = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    n.append(...kids.flat().filter(k => k !== null && k !== ""));
    return n;
  };
  const icon = name => {
    const d = (window.ICONS || {})[name];
    if (!d) return null;
    const NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", d[0]); svg.setAttribute("aria-hidden", "true");
    for (const path of d[1]) { const p = document.createElementNS(NS, "path"); p.setAttribute("d", path); svg.append(p); }
    return svg;
  };
  const root = document.documentElement;
  try { const t = localStorage.getItem("theme"); if (t) root.dataset.theme = t; } catch {}

  const home = () => {
    const links = [["GitHub", S.github], ["LinkedIn", S.linkedin], S.email && ["Email", "mailto:" + S.email]].filter(Boolean);
    const toggle = el("button", { class: "btn", type: "button" }, "Switch light / dark");
    toggle.onclick = () => {
      const dark = root.dataset.theme ? root.dataset.theme === "dark" : !matchMedia("(prefers-color-scheme: light)").matches;
      root.dataset.theme = dark ? "light" : "dark";
      try { localStorage.setItem("theme", root.dataset.theme); } catch {}
    };
    const aside = el("aside", {},
      el("div", {}, el("div", { class: "mark" }), el("div", { class: "name" }, S.name), el("p", { class: "muted" }, S.role)),
      S.cv ? el("a", { class: "btn primary", href: S.cv }, "Download CV") : el("span", { class: "btn primary off" }, "CV coming soon"),
      el("div", { class: "links" }, links.map(([t, h]) => el("a", { class: "btn", href: h }, icon(t), t))),
      el("details", matchMedia("(min-width: 640px)").matches ? { class: "skills", open: "" } : { class: "skills" }, el("summary", {}, "Skills and tools"),
        S.skills.map(([name, items]) => el("div", {}, el("h2", {}, name), el("div", { class: "chips" }, items.map(i => el("span", {}, icon(i), i)))))),
      el("div", { class: "muted small" }, S.education.map(e => el("div", {}, e))),
      toggle);
    const roles = S.experience.map(r => el("div", { class: "card" },
      el("div", { class: "when" }, r.when), el("h3", {}, r.title), el("div", { class: "muted" }, r.result),
      el("details", {}, el("summary", {}, "More"), el("ul", {}, r.more.map(m => el("li", {}, m))), el("div", { class: "stack" }, r.stack))));
    const projects = S.projects.map(p => el(p.page ? "a" : "div", p.page ? { class: "card", href: p.page } : { class: "card" },
      el("h3", {}, p.title), el("div", { class: "muted" }, p.line),
      el("div", { class: "flow" }, p.flow.flatMap((s, i) => [i ? el("i", {}, "→") : null, el("span", {}, s)])),
      p.page ? el("strong", { class: "when" }, "Read the story →") : null));
    const [a, b, c] = S.headline;
    const main = el("main", {},
      el("header", {}, el("h1", {}, a, el("em", {}, b), c), el("p", {}, S.intro)),
      el("div", { class: "stats" }, S.stats.map(([n, t]) => el("div", {}, el("strong", {}, n), el("span", { class: "muted" }, t)))),
      el("div", { class: "cols" }, el("section", {}, el("h2", {}, "Projects"), projects), el("section", {}, el("h2", {}, "Experience"), roles)));
    return el("div", { class: "layout" }, aside, main);
  };

  const story = p => el("article", {},
    el("nav", {}, el("a", { href: "index.html" }, "← All projects")),
    el("h1", {}, p.title), el("p", { class: "muted" }, p.summary),
    p.repo ? el("p", {}, el("a", { class: "when", href: p.repo }, "View the code on GitHub →")) : null,
    el("div", { class: "facts" }, p.facts.map(([k, v]) => el("div", {}, el("strong", {}, k), el("div", {}, v)))),
    p.video ? el("figure", { class: "demo" }, el("video", { src: p.video.src, poster: p.video.poster, controls: "", muted: "", playsinline: "", preload: "metadata" }), el("figcaption", { class: "muted small" }, p.video.caption)) : null,
    p.sections.flatMap(([h, ps]) => [el("h2", {}, h), ...ps.map(t => el("p", {}, t))]),
    el("h2", {}, p.diagramTitle),
    el("figure", { class: "arch" }, p.diagram.flatMap(([name, note], i) => [i ? el("i", { "aria-hidden": "true" }, "↓") : null, el("div", {}, el("strong", {}, name), el("span", { class: "muted small" }, note))])),
    el("h2", {}, p.resultsTitle),
    el("div", { class: "stats" }, p.results.map(([n, t]) => el("div", {}, el("strong", {}, n), el("span", { class: "muted" }, t)))));

  const key = document.body.dataset.page;
  document.body.append(key ? story(S[key]) : home());
})();
