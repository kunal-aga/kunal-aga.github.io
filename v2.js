(() => {
  const S = window.SITE, page = document.body.dataset.page, home = page ? "index.html" : "", rail = document.body.classList.contains("rail");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const el = (tag, a = {}, ...k) => { const n = document.createElement(tag); for (const x in a) n.setAttribute(x, a[x]); n.append(...k.flat().filter(v => v != null && v !== false)); return n; };
  const icon = name => { const d = window.ICONS[name]; if (!d) return null; const NS = "http://www.w3.org/2000/svg", s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", d[0]); s.setAttribute("aria-hidden", "true"); for (const x of d[1]) { const p = document.createElementNS(NS, "path"); p.setAttribute("d", x); s.append(p); } return s; };
  // Plain graduation cap and certificate ribbon, drawn here so no school or vendor logo is needed.
  const eduIcon = cert => { const NS = "http://www.w3.org/2000/svg", s = document.createElementNS(NS, "svg"), p = document.createElementNS(NS, "path"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); p.setAttribute("d", cert ? "M12 3a6 6 0 1 1 0 12 6 6 0 0 1 0-12zM8.5 14 7 22l5-3 5 3-1.5-8M9.8 9l1.6 1.6L14.4 7.6" : "M2 9l10-5 10 5-10 5zM6 11.5V17c3.500 2.700 8.500 2.700 12 0v-5.500M22 9v6"); s.append(p); return s; };
  const chips = items => el("div", { class: "chips" }, items.map(i => el("span", {}, icon(i), i)));
  const links = () => el("div", { class: "row" }, S.cv ? el("a", { class: "btn primary", href: S.cv, target: "_blank", rel: "noopener" }, "Download CV") : el("span", { class: "btn primary off" }, "CV coming soon"), el("a", { class: "btn", href: S.github }, icon("GitHub"), "GitHub"), el("a", { class: "btn", href: S.linkedin }, icon("LinkedIn"), "LinkedIn"), S.email ? el("a", { class: "btn", href: "mailto:" + S.email }, icon("Email"), "Email") : null);
  const skills = () => S.skills.map(([n, items]) => el("div", { class: "reveal" }, el("h3", {}, n), chips(items)));
  const nav = [["home", "Home"], ["work", "Projects"], ["path", "Experience"], ["about", "About"], ...(rail ? [] : [["tools", "Skills"]])];
  document.body.append(
    el("canvas", { "aria-hidden": "true" }),
    el("nav", { class: "top" }, el("a", { href: home + "#home", class: "hand" }, "kunal."), nav.slice(1).map(([h, t]) => el("a", { href: home + "#" + h }, t))));
  const colors = [1, 2, 3].map(i => getComputedStyle(document.documentElement).getPropertyValue("--s" + i));
  if (rail) document.body.append(el("aside", { class: "side" }, el("div", { class: "name" }, S.name), S.skills.map(([n, i]) => el("div", {}, el("h3", {}, n), chips(i)))));
  // Letters start scattered and settle into place. Hover or tap to scramble them again.
  const messy = text => { let i = 0; const n = el("em", { class: "messy", role: "text", "aria-label": text }, text.split(" ").flatMap((w, j) => [j ? " " : null, el("span", { class: "word", "aria-hidden": "true" }, [...w].map(c => { const k = i++, at = (m, r) => Math.round(Math.sin(k * m + 1) * r); return el("b", { style: `--x:${at(7, 26)}px;--y:${at(13, 34)}px;--r:${at(5, 55)}deg;--i:${k}` }, c); }))]));
    n.onpointerenter = n.onclick = () => { if (n.getAnimations({ subtree: true }).some(a => a.playState === "running")) return; n.classList.add("again"); void n.offsetWidth; n.classList.remove("again"); };
    return n; };
  // Project story pages share the home page's look.
  const story = (p, key) => { const others = S.projects.filter(x => x.page !== key + ".html"); return el("main", { class: "wrap" }, el("article", { class: "story-page" },
    el("header", { class: "reveal" }, el("a", { class: "hand", href: "index.html#work" }, "← all projects"), el("h1", {}, p.title), el("p", { class: "lead big" }, p.summary),
      p.repo ? el("p", {}, el("a", { class: "btn", href: p.repo }, icon("GitHub"), "View the code")) : null),
    el("dl", { class: "meta reveal" }, p.facts.map(([k, v]) => el("div", {}, el("dt", {}, k), el("dd", {}, v)))),
    p.video ? el("figure", { class: "demo reveal" }, el("video", { src: p.video.src, poster: p.video.poster, controls: "", muted: "", playsinline: "", preload: "metadata" }), el("figcaption", { class: "muted" }, p.video.caption)) : null,
    p.sections.map(([h, ps]) => el("div", { class: "part reveal" }, el("h2", {}, h), ps.map(t => el("p", {}, t)))),
    el("div", { class: "part reveal" }, el("h2", {}, p.diagramTitle), el("ol", { class: "arch" }, p.diagram.map(([t, d], j) => el("li", { style: "--i:" + j }, el("b", {}, t), el("span", {}, d))))),
    el("div", { class: "part reveal" }, el("h2", {}, p.resultsTitle), el("div", { class: "facts" }, p.results.map(([n, t]) => el("div", {}, el("strong", {}, n), el("span", {}, t))))),
    el("div", { class: "part reveal" }, el("p", { class: "hand" }, "keep reading"), el("div", { class: "pair" }, others.map(o => el("a", { class: "mini", href: o.page }, el("h3", {}, o.title), el("p", {}, o.line), el("span", {}, "Read the story →"))))),
    el("div", { class: "reveal end-links" }, links()))); };
  const F = S.fmcg;
  if (page) document.body.append(story(S[page], page));
  else document.body.append(el("main", { class: "wrap" },
    el("section", { id: "home" },
      el("p", { class: "hand reveal" }, "hey there,"),
      el("h1", { class: "reveal" }, "I'm ", el("em", {}, "Kunal"), "."),
      el("p", { class: "lead big reveal" }, "Give me your ", messy("messiest data"), ". I'll tell the ", el("span", { class: "solid" }, "diamonds from the stones"), " and turn them into growth."),
      el("div", { class: "reveal" }, links()),
      el("a", { href: "#sofar", class: "cue hand" }, "scroll ↓")),
    el("section", { id: "sofar" }, el("p", { class: "hand reveal" }, "at a glance"),
      el("div", { class: "facts reveal" }, [["8+ years", "building data platforms across insurance, agri-tech, fintech and consumer apps"], ["Tech & project lead", "40+ engineers and students led or mentored, delivering end to end with business teams"], ["Petabytes deep", "sheer volume: per-second geospatial telemetry from thousands of farm fields, at Raven"], ["30,000+ tables wide", "sheer breadth: raw data from many source systems across an insurer, at Guardian"]].map(([n, t]) => el("div", {}, el("strong", {}, n), el("span", {}, t))))),
    el("div", { id: "work" },
      el("h2", { class: "reveal chapter" }, "Things I've built"),
      el("section", { class: "feature" },
        el("div", { class: "reveal" }, el("p", { class: "hand" }, "the big one"), el("h2", {}, F.title), el("p", { class: "lead" }, F.summary),
          el("p", { class: "muted" }, "The ERP had no documented schema. I decoded it, built the pipeline and a tested data model, then put a plain-language assistant on top that answers in English or Hindi.")),
        el("ol", { class: "arch reveal", "aria-label": F.diagramTitle }, F.diagram.map(([t, d], j) => el("li", { style: "--i:" + j }, el("b", {}, t), el("span", {}, d)))),
        el("div", { class: "facts reveal" }, F.results.map(([n, t]) => el("div", {}, el("strong", {}, n), el("span", {}, t)))),
        el("div", { class: "row reveal" }, el("a", { class: "btn", href: S.projects[0].page }, "Read the story →"), el("a", { class: "btn", href: F.repo }, icon("GitHub"), "Code"))),
      el("section", { class: "others" }, el("p", { class: "hand reveal" }, "also built, during my master's"),
        el("div", { class: "pair" }, S.projects.slice(1).map(p => el("a", { class: "mini reveal", href: p.page }, el("h3", {}, p.title), el("p", {}, p.line), el("p", { class: "kicker" }, p.flow.join(" → ")), el("span", {}, "Read the story →")))))),
    el("section", { id: "path" }, el("h2", { class: "reveal" }, "Where I've been"), el("div", { class: "timeline" }, S.experience.map(r => el("div", { class: "role reveal" }, el("div", { class: "kicker" }, r.when), el("h3", {}, r.title), el("p", {}, r.result), el("details", {}, el("summary", {}, "More"), r.more.map(m => el("p", { class: "muted" }, m)), el("p", { class: "kicker" }, r.stack)))))),
    el("section", { id: "about" }, el("div", { class: "reveal" }, el("p", { class: "hand" }, "what I care about"),
        el("h2", {}, "I can't look at data without asking what it ", el("em", {}, "isn't"), " telling me.")),
      el("p", { class: "story reveal" }, "There's always ", el("strong", {}, "one more question"), ", one more source, one more missing piece. So I follow it off the map, find the opportunity, then bring it back to earth: ", el("strong", {}, "what does the business need, and what is it worth?")),
      el("p", { class: "story reveal" }, "I sweat ", el("strong", {}, "data quality"), " on the way, because catching anomalies at scale is hard, and fun for exactly that reason. Then comes my favorite kind of puzzle, fitting ", el("strong", {}, "cloud and distributed pieces"), " together until people, and AI, can put all that data to work."),
      el("div", { class: "clock reveal" }, el("p", { class: "hand" }, "off the clock"), el("div", { class: "chips" }, ["Formula One", "craft beer", "hiking"].map(x => el("span", {}, x))), el("p", { class: "muted" }, "Preferably not all at once."))),
    el("section", { id: "tools" }, rail ? el("h2", { class: "reveal" }, "Education") : [el("h2", { class: "reveal" }, "What I work with"), el("div", { class: "skills" }, skills())], rail ? null : el("h2", { class: "reveal edu-head" }, "Education"), el("ul", { class: "edu reveal" }, S.education.map(e => { const [name, ...rest] = e.split(" · "); return el("li", {}, el("span", { class: "badge" }, eduIcon(/Certified/.test(e))), el("div", {}, el("strong", {}, name), rest.length ? el("span", {}, rest.join(" · ")) : null)); })), el("div", { class: "reveal end-links" }, links()))));

  // Scroll reveals, with numbers counting up the first time they appear.
  const count = s => { const m = s.textContent && s.dataset.n.match(/^(\d+)(.*)$/); if (!m || still) return; const t0 = performance.now(); (function f(t) { const k = Math.min(1, (t - t0) / 1200); s.textContent = Math.round(m[1] * (1 - (1 - k) ** 3)) + m[2]; if (k < 1) requestAnimationFrame(f); })(t0); };
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; e.target.classList.remove("wait"); e.target.classList.add("in"); e.target.querySelectorAll("[data-n]").forEach(count); io.unobserve(e.target); }), { threshold: page ? .05 : .2 });
    document.querySelectorAll(".reveal").forEach(n => { n.classList.add("wait"); io.observe(n); });
  }

  // Live background. A: scattered points settle into ordered lanes, bronze to silver to gold. B: a drifting network that reaches for the pointer.
  const cv = document.querySelector("canvas"), g = cv.getContext("2d");
  let w, h, pts, mouse = null;
  const size = () => { const d = Math.min(2, devicePixelRatio || 1); w = innerWidth; h = innerHeight; cv.width = w * d; cv.height = h * d; g.setTransform(d, 0, 0, d, 0, 0);
    pts = Array.from({ length: Math.min(rail ? 90 : 240, Math.round(w * h / (rail ? 12000 : 4500))) }, () => ({ x: Math.random() * w, y: Math.random() * h, lane: Math.floor(Math.random() * 9), v: .35 + Math.random() * .9, o: Math.random() * 6.28, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 })); };
  const draw = t => {
    g.clearRect(0, 0, w, h);
    if (!rail) for (const p of pts) {
      if (!still) p.x = (p.x + p.v) % w;
      const k = p.x / w, lane = h * (.08 + p.lane * .105), mess = Math.max(0, 1 - k * 1.5);
      const y = lane + Math.sin(k * 7 + p.lane + t / 4000) * 18 + (p.y - lane) * mess + Math.sin(p.o + t / 900) * 14 * mess;
      g.fillStyle = colors[k < .34 ? 0 : k < .67 ? 1 : 2]; g.globalAlpha = .85;
      g.fillRect(p.x, y, 3 + 9 * (1 - mess), 2);
    } else {
      for (const p of pts) { if (!still) { p.x = (p.x + p.vx + w) % w; p.y = (p.y + p.vy + h) % h; } g.fillStyle = "rgba(47,70,216,.45)"; g.beginPath(); g.arc(p.x, p.y, 2.2, 0, 6.29); g.fill(); }
      const all = mouse ? pts.concat(mouse) : pts;
      for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) { const d = Math.hypot(all[i].x - all[j].x, all[i].y - all[j].y), max = all[j] === mouse ? 200 : 130; if (d < max) { g.strokeStyle = "rgba(47,70,216," + .28 * (1 - d / max) + ")"; g.beginPath(); g.moveTo(all[i].x, all[i].y); g.lineTo(all[j].x, all[j].y); g.stroke(); } }
    }
    if (!still) requestAnimationFrame(draw);
  };
  addEventListener("resize", () => { size(); if (still) draw(0); });
  addEventListener("pointermove", e => mouse = { x: e.clientX, y: e.clientY });
  size(); draw(0);
})();
