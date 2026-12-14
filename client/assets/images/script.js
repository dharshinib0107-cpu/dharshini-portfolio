/* ============================================================
   Dharshini B — interactive portfolio
   EDIT HERE: your projects, then everything else just works.
   ============================================================ */
const PROJECTS = [
  { featured: true, title: "Bug Hunt Portfolio", desc: "This very website: a hand-built interactive portfolio with a cursor-reactive particle portrait, a playable Bug Hunt game where developer bugs run from your cursor, and a BFS vs A* pathfinding playground. Built with vanilla JavaScript, Canvas and CSS, with no frameworks.", tags: ["JavaScript", "Canvas", "CSS", "Algorithms"], images: ["assets/images/game.png"], github: "https://github.com/dharshinib0107-cpu/dharshini-portfolio", live: "https://dharshini-portfolio-kappa.vercel.app" },
  { title: "AuraFields", desc: "LoRa-based disaster alert prototype exploring early flood detection and offline communication, so warnings still reach people when the internet is down.", tags: ["LoRa", "IoT", "Embedded", "Disaster Management"], images: ["assets/images/cmrproject1.jpeg", "assets/images/cmrproject2.jpeg", "assets/images/cmrproject3.jpeg", "assets/images/cmrproject4.jpeg", "assets/images/cmrproject5.jpeg"], github: "", live: "" },
  { title: "DrainDNA", desc: "Smart drainage monitoring platform that combines physical prototyping, QR-based inspections and digital reporting.", tags: ["IoT", "QR Inspection", "Web"], images: [], github: "", live: "" },
  { title: "Shield-i", desc: "Full-stack internship verification platform with rule-based scam detection and risk classification.", tags: ["Full Stack", "Rule-based Detection"], images: [], github: "", live: "" },
  { title: "Taskly", desc: "Full-stack task management application with Kanban workflows, authentication and persistent task tracking.", tags: ["Full Stack", "Auth", "Kanban"], images: [], github: "", live: "" },
  { title: "1M1B: Local Sustainability Podcast", desc: "Created a clean-energy awareness podcast initiative, reaching 15+ listeners and collecting 30 audience responses through community engagement.", tags: ["Community", "Sustainability", "Content"], images: ["assets/images/1M1Bproject.png"], github: "", live: "" }
];
const EMAIL = "dharshinib0107@gmail.com";
const PORTRAIT_SRC = "assets/images/me.png";   // optional photo; falls back to your initials if missing
const PORTRAIT_FALLBACK_TEXT = "DB";

(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mouse = { x: -9999, y: -9999 };
  addEventListener("pointermove", e => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
  document.addEventListener("pointerleave", () => { mouse.x = mouse.y = -9999; });

  const toastEl = $("#toast"); let toastT;
  function toast(msg) {
    toastEl.textContent = msg; toastEl.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Projects ---------- */
  $("#projectGrid").innerHTML = PROJECTS.map(p => `
    <article class="card tilt${p.featured ? " featured" : ""}">
      ${p.images && p.images.length ? `<div class="shot" data-imgs='${esc(JSON.stringify(p.images))}'><img src="${esc(p.images[0])}" alt="${esc(p.title)} screenshot" loading="lazy">${p.images.length > 1 ? `<span class="count mono">1 / ${p.images.length} · hover</span>` : ""}</div>` : `<div class="folder" aria-hidden="true">🗂</div>`}
      ${p.featured ? `<span class="badge mono">★ featured · playable</span>` : ""}
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.desc)}</p>
      <div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>
      <div class="links">
        ${p.github ? `<a href="${esc(p.github)}" target="_blank" rel="noopener">GitHub ↗</a>` : ""}
        ${p.live ? `<a href="${esc(p.live)}" target="_blank" rel="noopener">Live ↗</a>` : ""}
      </div>
    </article>`).join("");
  // hovering a multi-image card cycles through its photos
  $$(".shot").forEach(box => {
    const imgs = JSON.parse(box.dataset.imgs); if (imgs.length < 2) return;
    const img = $("img", box), cnt = $(".count", box); let i = 0, t;
    const show = n => { i = n % imgs.length; img.src = imgs[i]; cnt.textContent = `${i + 1} / ${imgs.length} · hover`; };
    box.closest(".card").addEventListener("pointerenter", () => { t = setInterval(() => show(i + 1), 1000); });
    box.closest(".card").addEventListener("pointerleave", () => { clearInterval(t); show(0); });
  });

  /* ---------- Tilt + cursor spotlight on cards ---------- */
  $$(".tilt").forEach(el => {
    el.addEventListener("pointermove", e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty("--mx", x * 100 + "%"); el.style.setProperty("--my", y * 100 + "%");
      if (!reduce) el.style.transform = `perspective(800px) rotateX(${(0.5 - y) * 9}deg) rotateY(${(x - 0.5) * 9}deg) translateY(-4px)`;
    });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  });

  /* ---------- Scroll reveal, active nav, counters ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); countUp(e.target); }
  }), { threshold: 0.12 });
  $$(".reveal").forEach(el => io.observe(el));
  function countUp(root) {
    $$("[data-count]", root).forEach(el => {
      const end = +el.dataset.count; if (reduce) { el.textContent = end + "+"; return; }
      const t0 = performance.now();
      (function step(t) {
        const k = Math.min(1, (t - t0) / 1200);
        el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + (k === 1 ? "+" : "");
        if (k < 1) requestAnimationFrame(step);
      })(t0);
    });
  }
  const links = $$(".nav nav a");
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach(s => spy.observe(s));

  /* ---------- Tabs ---------- */
  $$(".tabs button").forEach(btn => btn.addEventListener("click", () => {
    $$(".tabs button").forEach(b => b.setAttribute("aria-selected", b === btn));
    $$(".tabpanel").forEach(p => p.hidden = p.id !== "tab-" + btn.dataset.tab);
  }));

  /* ---------- Background constellation that follows the cursor ---------- */
  (function bg() {
    const c = $("#bg"), ctx = c.getContext("2d"); let w, h, nodes = [];
    function size() {
      const dpr = Math.min(devicePixelRatio || 1, 2); w = innerWidth; h = innerHeight;
      c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(110, w * h / 15000));
      nodes = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 }));
    }
    function frame() {
      ctx.clearRect(0, 0, w, h);
      for (const n of nodes) {
        if (!reduce) { n.x += n.vx; n.y += n.vy; }
        if (n.x < 0 || n.x > w) n.vx *= -1; if (n.y < 0 || n.y > h) n.vy *= -1;
        const dx = mouse.x - n.x, dy = mouse.y - n.y, d = Math.hypot(dx, dy);
        if (!reduce && d < 190 && d > 1) { const f = (1 - d / 190) * 1.8; n.x += dx / d * f; n.y += dy / d * f; }
      }
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 120) { ctx.strokeStyle = `rgba(94,234,212,${(1 - d / 120) * .22})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (dm < 170) { ctx.strokeStyle = `rgba(249,168,212,${(1 - dm / 170) * .6})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
        ctx.fillStyle = dm < 170 ? "rgba(249,168,212,.9)" : "rgba(94,234,212,.55)";
        ctx.beginPath(); ctx.arc(a.x, a.y, 1.5, 0, 6.283); ctx.fill();
      }
      if (!reduce) requestAnimationFrame(frame);
    }
    size(); addEventListener("resize", () => { size(); if (reduce) frame(); }); frame();
  })();

  /* ---------- Particle portrait ---------- */
  (function portrait() {
    const c = $("#portrait"), ctx = c.getContext("2d"), S = 440, STEP = 5;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    c.width = c.height = S * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    let parts = [], visible = true;
    new IntersectionObserver(e => visible = e[0].isIntersecting).observe(c);

    function build(img) {
      const off = document.createElement("canvas"); off.width = off.height = S;
      const o = off.getContext("2d", { willReadFrequently: true });
      let usedImage = false;
      if (img) {
        const s = Math.max(S / img.width, S / img.height), w = img.width * s, h = img.height * s;
        o.drawImage(img, (S - w) / 2, (S - h) / 2.6, w, h); usedImage = true;
      } else {
        o.fillStyle = "#fff"; o.textAlign = "center"; o.textBaseline = "middle";
        o.font = "700 250px Outfit, system-ui, sans-serif"; o.fillText(PORTRAIT_FALLBACK_TEXT, S / 2, S / 2 + 10);
      }
      let data;
      try { data = o.getImageData(0, 0, S, S).data; } catch (_) { return build(null); } // file:// canvas taint
      parts = [];
      for (let y = 0; y < S; y += STEP) for (let x = 0; x < S; x += STEP) {
        const i = (y * S + x) * 4;
        const lum = usedImage ? (data[i] * .3 + data[i + 1] * .59 + data[i + 2] * .11) / 255 : data[i + 3] / 255;
        if (lum > (usedImage ? .22 : .5)) parts.push({
          hx: x, hy: y, x: Math.random() * S, y: Math.random() * S, vx: 0, vy: 0,
          a: usedImage ? .25 + lum * .75 : 1, r: usedImage ? 1 + lum * 1.2 : 1.8
        });
      }
    }
    const R = 80;
    function frame() {
      requestAnimationFrame(frame); if (!visible) return;
      ctx.clearRect(0, 0, S, S);
      const rect = c.getBoundingClientRect(), k = S / rect.width;
      const mx = (mouse.x - rect.left) * k, my = (mouse.y - rect.top) * k, near = [];
      for (const p of parts) {
        const dx = p.x - mx, dy = p.y - my, d = Math.hypot(dx, dy);
        if (!reduce && d < R && d > .1) { const f = (1 - d / R) * 5; p.vx += dx / d * f; p.vy += dy / d * f; }
        if (reduce) { p.x = p.hx; p.y = p.hy; } else {
          p.vx += (p.hx - p.x) * .045; p.vy += (p.hy - p.y) * .045; p.vx *= .86; p.vy *= .86; p.x += p.vx; p.y += p.vy;
        }
        const hot = d < R * 1.5;
        ctx.fillStyle = hot ? `rgba(249,168,212,${Math.min(1, p.a + .3)})` : `rgba(94,234,212,${p.a})`;
        ctx.fillRect(p.x, p.y, p.r, p.r);
        if (hot && near.length < 140) near.push(p);
      }
      ctx.lineWidth = .6;
      for (let i = 0; i < near.length; i++) for (let j = i + 1; j < near.length; j++) {
        const d = Math.hypot(near[i].x - near[j].x, near[i].y - near[j].y);
        if (d < 26) { ctx.strokeStyle = `rgba(249,168,212,${(1 - d / 26) * .5})`; ctx.beginPath(); ctx.moveTo(near[i].x, near[i].y); ctx.lineTo(near[j].x, near[j].y); ctx.stroke(); }
      }
    }
    c.addEventListener("pointerdown", e => {   // click = burst, then particles reform
      const rect = c.getBoundingClientRect(), k = S / rect.width, mx = (e.clientX - rect.left) * k, my = (e.clientY - rect.top) * k;
      for (const p of parts) { const dx = p.x - mx, dy = p.y - my, d = Math.hypot(dx, dy) || 1; if (d < 220) { const f = (1 - d / 220) * 28; p.vx += dx / d * f + (Math.random() - .5) * 6; p.vy += dy / d * f + (Math.random() - .5) * 6; } }
    });
    const img = new Image();
    img.onload = () => { build(img); frame(); };
    img.onerror = () => { build(null); frame(); };
    img.src = PORTRAIT_SRC;
  })();

  /* ---------- Algorithm playground: BFS vs A* ---------- */
  (function playground() {
    const COLS = 32, ROWS = 14, CELL = 24, c = $("#pf"), ctx = c.getContext("2d"), stats = $("#pfStats");
    const dpr = Math.min(devicePixelRatio || 1, 2);
    c.width = COLS * CELL * dpr; c.height = ROWS * CELL * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const start = [3, 7], goal = [28, 7];
    let walls = new Set(), visited = new Map(), path = [], anim = 0, drawing = null;
    const key = (x, y) => x + "," + y;

    function draw() {
      ctx.clearRect(0, 0, COLS * CELL, ROWS * CELL);
      ctx.strokeStyle = "rgba(148,178,255,.07)";
      for (let x = 0; x <= COLS; x++) { ctx.beginPath(); ctx.moveTo(x * CELL, 0); ctx.lineTo(x * CELL, ROWS * CELL); ctx.stroke(); }
      for (let y = 0; y <= ROWS; y++) { ctx.beginPath(); ctx.moveTo(0, y * CELL); ctx.lineTo(COLS * CELL, y * CELL); ctx.stroke(); }
      for (const [k, t] of visited) { const [x, y] = k.split(",").map(Number); ctx.fillStyle = `rgba(185,166,255,${Math.max(.15, .55 - t * .00035)})`; ctx.fillRect(x * CELL + 2, y * CELL + 2, CELL - 4, CELL - 4); }
      ctx.fillStyle = "#ffe27a"; for (const [x, y] of path) ctx.fillRect(x * CELL + 5, y * CELL + 5, CELL - 10, CELL - 10);
      ctx.fillStyle = "#6b83ad"; for (const k of walls) { const [x, y] = k.split(",").map(Number); ctx.fillRect(x * CELL + 1, y * CELL + 1, CELL - 2, CELL - 2); }
      ctx.fillStyle = "#5eead4"; ctx.fillRect(start[0] * CELL + 3, start[1] * CELL + 3, CELL - 6, CELL - 6);
      ctx.fillStyle = "#f9a8d4"; ctx.fillRect(goal[0] * CELL + 3, goal[1] * CELL + 3, CELL - 6, CELL - 6);
    }
    function search(kind) {
      const order = [], prev = new Map(), g = new Map([[key(...start), 0]]);
      const h = (x, y) => Math.abs(x - goal[0]) + Math.abs(y - goal[1]);
      let open = [[...start, 0]], seen = new Set([key(...start)]), found = false;
      while (open.length) {
        let idx = 0;
        if (kind === "astar") for (let i = 1; i < open.length; i++) if (g.get(key(open[i][0], open[i][1])) + h(open[i][0], open[i][1]) < g.get(key(open[idx][0], open[idx][1])) + h(open[idx][0], open[idx][1])) idx = i;
        const [x, y] = open.splice(idx, 1)[0]; order.push([x, y]);
        if (x === goal[0] && y === goal[1]) { found = true; break; }
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nx = x + dx, ny = y + dy, k = key(nx, ny);
          if (nx < 0 || ny < 0 || nx >= COLS || ny >= ROWS || walls.has(k) || seen.has(k)) continue;
          seen.add(k); prev.set(k, [x, y]); g.set(k, g.get(key(x, y)) + 1); open.push([nx, ny]);
        }
      }
      const p = []; if (found) { let cur = goal; while (cur && key(...cur) !== key(...start)) { p.push(cur); cur = prev.get(key(...cur)); } p.reverse(); }
      return { order, path: p, found };
    }
    function run(kind) {
      cancelAnimationFrame(anim); visited = new Map(); path = [];
      const r = search(kind); let i = 0;
      const label = kind === "astar" ? "A*" : "BFS";
      (function step() {
        const batch = reduce ? r.order.length : 6;
        for (let n = 0; n < batch && i < r.order.length; n++, i++) visited.set(key(...r.order[i]), i);
        stats.textContent = `${label} · visited ${visited.size}`;
        draw();
        if (i < r.order.length) anim = requestAnimationFrame(step);
        else { path = r.path; draw(); stats.textContent = r.found ? `${label} · visited ${r.order.length} · path ${r.path.length}` : `${label} · no path! visited ${r.order.length}`; }
      })();
    }
    function cellAt(e) { const r = c.getBoundingClientRect(); return [Math.floor((e.clientX - r.left) / r.width * COLS), Math.floor((e.clientY - r.top) / r.height * ROWS)]; }
    function paint(e) {
      const [x, y] = cellAt(e), k = key(x, y);
      if (x < 0 || y < 0 || x >= COLS || y >= ROWS || (x === start[0] && y === start[1]) || (x === goal[0] && y === goal[1])) return;
      if (drawing === "add") walls.add(k); else walls.delete(k);
      visited = new Map(); path = []; draw();
    }
    c.addEventListener("pointerdown", e => { c.setPointerCapture(e.pointerId); const [x, y] = cellAt(e); drawing = walls.has(key(x, y)) ? "del" : "add"; cancelAnimationFrame(anim); paint(e); });
    c.addEventListener("pointermove", e => { if (drawing) paint(e); });
    c.addEventListener("pointerup", () => drawing = null);
    $$("[data-run]").forEach(b => b.addEventListener("click", () => run(b.dataset.run)));
    $("#pfClear").addEventListener("click", () => { cancelAnimationFrame(anim); walls.clear(); visited = new Map(); path = []; stats.textContent = "cleared"; draw(); });
    $("#pfMaze").addEventListener("click", () => {
      cancelAnimationFrame(anim); walls.clear(); visited = new Map(); path = [];
      for (let x = 0; x < COLS; x++) for (let y = 0; y < ROWS; y++) if (Math.random() < .26 && key(x, y) !== key(...start) && key(x, y) !== key(...goal)) walls.add(key(x, y));
      stats.textContent = "random walls placed"; draw();
    });
    draw();
  })();

  /* ---------- Game mode: Bug Hunt ---------- */
  const BUGS = [
    ["NullPointerException", "Java: always check for null before you dereference."],
    ["off-by-one", "Arrays start at 0, a classic LeetCode trap."],
    ["race condition", "Concurrency bugs only show up when you're not looking."],
    ["memory leak", "Good engineers close what they open."],
    ["infinite loop", "Every loop needs a way out. Check your base case."],
    ["404 not found", "Full stack tip: check the route, then the proxy."],
    ["merge conflict", "Git: small commits make conflicts small."],
    ["stack overflow", "Recursion needs a base case, and not only the site."]
  ];
  const gameBtn = $("#gameToggle"), scoreEl = $("#score");
  let bugs = [], score = 0, gameRaf = 0;
  function startGame() {
    document.body.classList.add("game"); gameBtn.setAttribute("aria-pressed", "true"); scoreEl.hidden = false; score = 0; updScore();
    bugs = BUGS.map(([name, tip]) => {
      const el = document.createElement("div"); el.className = "bug"; el.textContent = "🐛 " + name; document.body.appendChild(el);
      const b = { el, tip, name, x: Math.random() * (innerWidth - 160), y: 90 + Math.random() * (innerHeight - 160), vx: (Math.random() < .5 ? -1 : 1) * (.8 + Math.random()), vy: (Math.random() < .5 ? -1 : 1) * (.8 + Math.random()), dead: false };
      el.addEventListener("pointerdown", ev => { ev.preventDefault(); squash(b); });
      return b;
    });
    toast("Squash all 8 bugs. They run from your cursor!");
    (function loop() {
      for (const b of bugs) {
        if (b.dead) continue;
        const bx = b.x + 60, by = b.y + 10, dx = bx - mouse.x, dy = by - mouse.y, d = Math.hypot(dx, dy);
        if (d < 150 && d > 1) { b.vx += dx / d * .35; b.vy += dy / d * .35; }
        const sp = Math.hypot(b.vx, b.vy); if (sp > 4) { b.vx = b.vx / sp * 4; b.vy = b.vy / sp * 4; }
        b.x += b.vx; b.y += b.vy;
        if (b.x < 0 || b.x > innerWidth - 150) { b.vx *= -1; b.x = Math.max(0, Math.min(innerWidth - 150, b.x)); }
        if (b.y < 100 || b.y > innerHeight - 30) { b.vy *= -1; b.y = Math.max(100, Math.min(innerHeight - 30, b.y)); }
        b.el.style.transform = `translate(${b.x}px,${b.y}px)`;
      }
      gameRaf = requestAnimationFrame(loop);
    })();
  }
  function stopGame() {
    cancelAnimationFrame(gameRaf); bugs.forEach(b => b.el.remove()); bugs = [];
    document.body.classList.remove("game"); gameBtn.setAttribute("aria-pressed", "false"); scoreEl.hidden = true;
  }
  function updScore() { scoreEl.textContent = `🐛 ${score} / ${BUGS.length}`; }
  function squash(b) {
    if (b.dead) return; b.dead = true; b.el.classList.add("dead"); setTimeout(() => b.el.remove(), 350);
    score++; updScore(); toast(`${b.name} squashed · ${b.tip}`);
    if (score === BUGS.length) win();
  }
  function win() {
    $("#secret").hidden = false;
    if (!reduce) for (let i = 0; i < 50; i++) {
      const s = document.createElement("div"); s.className = "confetti"; s.textContent = ["🌸", "✨", "💚", "🎉"][i % 4];
      s.style.left = Math.random() * 100 + "vw"; s.style.top = "-30px"; document.body.appendChild(s);
      s.animate([{ transform: "translateY(0) rotate(0)", opacity: 1 }, { transform: `translateY(${innerHeight + 60}px) rotate(${Math.random() * 720}deg)`, opacity: .2 }], { duration: 1800 + Math.random() * 1600, easing: "ease-in" }).onfinish = () => s.remove();
    }
    setTimeout(() => { toast("Build passed 🎉 secret unlocked in Contact"); $("#contact").scrollIntoView({ behavior: "smooth" }); stopGame(); }, 900);
  }
  const toggleGame = () => (document.body.classList.contains("game") ? stopGame() : startGame());
  gameBtn.addEventListener("click", toggleGame);

  /* ---------- Command palette (Ctrl/Cmd + K) ---------- */
  const pal = $("#palette"), pin = $("#paletteInput"), plist = $("#paletteList");
  const go = id => () => $(id).scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  const CMDS = [
    ["Go to Home", "section", go("#home")], ["Go to About", "section", go("#about")], ["Go to Experience", "section", go("#experience")],
    ["Go to Projects", "section", go("#projects")], ["Go to Playground", "section", go("#playground")], ["Go to Contact", "section", go("#contact")],
    ["Toggle Bug Hunt game", "game", toggleGame],
    ["Open GitHub", "link", () => open("https://github.com/dharshinib0107-cpu", "_blank", "noopener")],
    ["Open LinkedIn", "link", () => open("https://www.linkedin.com/in/dharshini-b-014614381/", "_blank", "noopener")],
    ["Copy email address", "copy", () => navigator.clipboard?.writeText(EMAIL).then(() => toast("Email copied"), () => toast(EMAIL))],
    ["Scatter the particles", "fun", () => { go("#home")(); const c = $("#portrait"), r = c.getBoundingClientRect(); c.dispatchEvent(new PointerEvent("pointerdown", { clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 })); }]
  ];
  let sel = 0, shown = CMDS;
  function renderPal() {
    const q = pin.value.trim().toLowerCase(); shown = CMDS.filter(c => c[0].toLowerCase().includes(q)); sel = Math.min(sel, Math.max(0, shown.length - 1));
    plist.innerHTML = shown.map((c, i) => `<li class="${i === sel ? "sel" : ""}" data-i="${i}">${esc(c[0])}<small>${c[1]}</small></li>`).join("") || "<li>No match</li>";
  }
  function openPal() { pal.hidden = false; pin.value = ""; sel = 0; renderPal(); pin.focus(); }
  function closePal() { pal.hidden = true; }
  function runSel() { const c = shown[sel]; if (c) { closePal(); setTimeout(c[2], 60); } }
  addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); pal.hidden ? openPal() : closePal(); }
    else if (!pal.hidden) {
      if (e.key === "Escape") closePal();
      else if (e.key === "ArrowDown") { e.preventDefault(); sel = (sel + 1) % shown.length; renderPal(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); sel = (sel - 1 + shown.length) % shown.length; renderPal(); }
      else if (e.key === "Enter") runSel();
    }
  });
  pin.addEventListener("input", () => { sel = 0; renderPal(); });
  plist.addEventListener("click", e => { const li = e.target.closest("li[data-i]"); if (li) { sel = +li.dataset.i; runSel(); } });
  pal.addEventListener("pointerdown", e => { if (e.target === pal) closePal(); });
  $("#openPalette").addEventListener("click", openPal);
})();
