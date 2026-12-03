/* ============================================================
   87Actual / Lab: the R&D room
   A star map of hypothetical work. Data: data/exhibits.json -> research
   ============================================================ */

(function () {
  "use strict";

  const room    = document.getElementById("rnd");
  const mapEl   = document.getElementById("rnd-map");
  const codec   = document.getElementById("codec");
  const clockEl = document.getElementById("rnd-clock");
  const countEl = document.getElementById("rnd-count");
  const rainEl  = document.getElementById("rnd-rain");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let research = [];
  let built = false;
  let clockTimer = null, rainTimer = null;
  let svg, world, zoomState = null, sysSel, moonSetSel, current = null;

  fetch("data/exhibits.json")
    .then(function (r) { return r.json(); })
    .then(function (data) {
      research = data.research || [];
      countEl.textContent = String(research.length).padStart(2, "0");
      document.getElementById("rnd-open").addEventListener("click", function () { open(); });
      document.getElementById("rnd-close").addEventListener("click", close);

      // Deep links: #rnd opens the room, #rnd-be-water opens a file
      const h = location.hash.slice(1);
      if (h === "rnd" || h.indexOf("rnd-") === 0) {
        open();
        const id = h.slice(4);
        if (id) setTimeout(function () { select(id); }, reduceMotion ? 0 : 900);
      }
    });

  // ---------- Room on / off ----------
  function open() {
    room.hidden = false;
    room.classList.remove("off");
    room.classList.add("on");
    document.body.style.overflow = "hidden";
    if (!built) build();
    startClock();
    startRain();
    history.replaceState(null, "", "#rnd");
    setTimeout(function () { document.getElementById("rnd-close").focus({ preventScroll: true }); }, 50);
  }

  function close() {
    deselect();
    room.classList.remove("on");
    room.classList.add("off");
    stopRain();
    clearInterval(clockTimer);
    setTimeout(function () { room.hidden = true; room.classList.remove("off"); }, reduceMotion ? 0 : 450);
    history.replaceState(null, "", location.pathname);
    document.getElementById("rnd-open").focus({ preventScroll: true });
  }

  document.addEventListener("keydown", function (e) {
    if (room.hidden || e.key !== "Escape") return;
    if (current) deselect(); else close();
  });

  // ---------- HUD clock ----------
  function startClock() {
    function tick() {
      const d = new Date();
      clockEl.textContent = [d.getUTCHours(), d.getUTCMinutes(), d.getUTCSeconds()]
        .map(function (n) { return String(n).padStart(2, "0"); }).join(":");
    }
    tick();
    clockTimer = setInterval(tick, 1000);
  }

  // ---------- Glyph rain in the background ----------
  function startRain() {
    if (reduceMotion) return;
    const ctx = rainEl.getContext("2d");
    const glyphs = "01ABCDEF87<>/\\=+*#";
    const size = 14;
    let cols, drops;
    function resize() {
      rainEl.width = rainEl.clientWidth;
      rainEl.height = rainEl.clientHeight;
      cols = Math.ceil(rainEl.width / size);
      drops = Array.from({ length: cols }, function () { return Math.random() * -50; });
    }
    resize();
    window.addEventListener("resize", resize);
    rainTimer = setInterval(function () {
      ctx.fillStyle = "rgba(2, 6, 4, 0.18)";
      ctx.fillRect(0, 0, rainEl.width, rainEl.height);
      ctx.fillStyle = "#39FF88";
      ctx.font = size + "px monospace";
      for (let i = 0; i < cols; i++) {
        if (Math.random() > 0.55) continue;           // sparse, not a wall
        const ch = glyphs.charAt(Math.floor(Math.random() * glyphs.length));
        ctx.fillText(ch, i * size, drops[i] * size);
        if (drops[i] * size > rainEl.height && Math.random() > 0.975) drops[i] = 0;
        drops[i] += 1;
      }
    }, 70);
  }
  function stopRain() { clearInterval(rainTimer); }

  // ---------- The star map ----------
  function build() {
    built = true;
    const W = mapEl.clientWidth, H = mapEl.clientHeight;

    svg = d3.select(mapEl).append("svg").attr("role", "img")
      .attr("aria-label", "Star map of research files");
    world = svg.append("g");

    const base = { x: W / 2, y: H / 2 + 10, k: Math.min(W, H) / 820 };
    zoomState = base;
    world.attr("transform", "translate(" + base.x + "," + base.y + ") scale(" + base.k + ")");

    // Orbit rings
    const rings = world.append("g");
    [110, 230, 350].forEach(function (r, i) {
      rings.append("circle").attr("class", "ring").attr("r", r);
      rings.append("g").attr("class", "spin" + (i % 2 ? " rev" : ""))
        .append("circle").attr("class", "ring dash").attr("r", r + 6);
    });
    // Tick marks on the outer ring, like a gauge
    const ticks = rings.append("g").attr("class", "spin rev");
    d3.range(0, 360, 6).forEach(function (a) {
      const rad = a * Math.PI / 180, r1 = 350, r2 = a % 30 === 0 ? 364 : 357;
      ticks.append("line").attr("class", "ring")
        .attr("x1", Math.cos(rad) * r1).attr("y1", Math.sin(rad) * r1)
        .attr("x2", Math.cos(rad) * r2).attr("y2", Math.sin(rad) * r2);
    });

    // Core
    const core = world.append("g");
    core.append("circle").attr("class", "core-pulse").attr("r", 14);
    core.append("circle").attr("class", "core").attr("r", 6);
    core.append("text").attr("class", "core-label").attr("text-anchor", "middle").attr("y", 34).text("CORE");

    // Systems sit on the middle ring
    const n = research.length;
    research.forEach(function (d, i) {
      const a = (-140 + i * (360 / Math.max(n, 1))) * Math.PI / 180;
      d.x = Math.cos(a) * 230; d.y = Math.sin(a) * 230; d.angle = a;
    });

    // Moons fan outward from each system
    moonSetSel = world.append("g").selectAll("g").data(research).join("g").attr("class", "moon-set");
    moonSetSel.each(function (d) {
      const g = d3.select(this);
      const m = d.moons.length;
      d.moons.forEach(function (label, j) {
        const spread = 0.42, a = d.angle + (j - (m - 1) / 2) * spread;
        const mx = d.x + Math.cos(a) * 112, my = d.y + Math.sin(a) * 112;
        const red = label.indexOf("REDACTED") > -1;
        g.append("line").attr("class", "moon-line")
          .attr("x1", d.x).attr("y1", d.y).attr("x2", mx).attr("y2", my);
        const mg = g.append("g").attr("class", "moon" + (red ? " redacted" : ""))
          .attr("transform", "translate(" + mx + "," + my + ")");
        mg.append("circle").attr("r", 5);
        const right = Math.cos(a) >= 0;
        mg.append("text").attr("x", right ? 10 : -10).attr("dy", "0.35em")
          .attr("text-anchor", right ? "start" : "end").text(label);
      });
    });

    sysSel = world.append("g").selectAll("g").data(research).join("g")
      .attr("class", "sys")
      .attr("tabindex", 0)
      .attr("role", "button")
      .attr("aria-label", function (d) { return "Research file " + d.code + ": " + d.title; })
      .attr("transform", function (d) { return "translate(" + d.x + "," + d.y + ")"; });

    sysSel.append("line").attr("class", "tether")
      .attr("x1", 0).attr("y1", 0)
      .attr("x2", function (d) { return -d.x; }).attr("y2", function (d) { return -d.y; });
    sysSel.append("circle").attr("class", "sys-glow").attr("r", 46);
    sysSel.append("circle").attr("class", "sys-body").attr("r", 30);
    sysSel.append("text").attr("class", "sys-code").attr("text-anchor", "middle").attr("dy", "0.35em")
      .text(function (d) { return d.code; });
    sysSel.append("text").attr("class", "sys-name").attr("text-anchor", "middle").attr("y", -58)
      .text(function (d) { return d.title; });
    sysSel.append("text").attr("class", "sys-tag").attr("text-anchor", "middle").attr("y", 66)
      .text(function (d) { return d.maturity.toUpperCase(); });

    // Lock-on brackets: four corners drawn as one path
    const s = 44, L = 14;
    sysSel.append("path").attr("class", "lock").attr("d",
      "M" + (-s) + "," + (-s + L) + "V" + (-s) + "H" + (-s + L) +
      "M" + (s - L) + "," + (-s) + "H" + s + "V" + (-s + L) +
      "M" + s + "," + (s - L) + "V" + s + "H" + (s - L) +
      "M" + (-s + L) + "," + s + "H" + (-s) + "V" + (s - L));

    sysSel.on("click", function (e, d) { e.stopPropagation(); select(d.id); });
    sysSel.on("keydown", function (e, d) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(d.id); }
    });
    svg.on("click", function () { if (current) deselect(); });

    window.addEventListener("resize", function () {
      if (room.hidden) return;
      const w = mapEl.clientWidth, h = mapEl.clientHeight;
      zoomState = { x: w / 2, y: h / 2 + 10, k: Math.min(w, h) / 820 };
      if (current) fly(current); else world.attr("transform", "translate(" + zoomState.x + "," + zoomState.y + ") scale(" + zoomState.k + ")");
    });
  }

  // ---------- Selection: lock on, fly in, open the codec ----------
  function select(id) {
    const d = research.find(function (r) { return r.id === id; });
    if (!d) return;
    current = d;
    svg.classed("has-lock", true);
    sysSel.classed("locked", function (r) { return r.id === id; });
    moonSetSel.classed("lit", function (r) { return r.id === id; });
    fly(d);
    renderCodec(d);
    history.replaceState(null, "", "#rnd-" + id);
  }

  function deselect() {
    if (!current) return;
    current = null;
    svg.classed("has-lock", false);
    sysSel.classed("locked", false);
    moonSetSel.classed("lit", false);
    codec.classList.remove("open");
    codec.setAttribute("aria-hidden", "true");
    world.transition().duration(reduceMotion ? 0 : 900).ease(d3.easeCubicInOut)
      .attr("transform", "translate(" + zoomState.x + "," + zoomState.y + ") scale(" + zoomState.k + ")");
    history.replaceState(null, "", "#rnd");
  }

  // Galaxy-map camera: swing toward the system and zoom, leaving room for the codec
  function fly(d) {
    const W = mapEl.clientWidth, H = mapEl.clientHeight;
    const narrow = window.innerWidth <= 720;
    const codecW = narrow ? 0 : Math.min(460, W - 56) + 28;
    const cx = (W - codecW) / 2, cy = narrow ? H * 0.26 : H / 2;
    const k = zoomState.k * (narrow ? 1.25 : 1.7);
    world.transition().duration(reduceMotion ? 0 : 1100).ease(d3.easeCubicInOut)
      .attr("transform", "translate(" + cx + "," + cy + ") scale(" + k + ") translate(" + (-d.x) + "," + (-d.y) + ")");
  }

  // ---------- The codec card ----------
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c];
    });
  }

  function renderCodec(d) {
    const i = research.indexOf(d) + 1;
    const moons = d.moons.map(function (m) {
      return "<span" + (m.indexOf("REDACTED") > -1 ? " class=\"redacted\"" : "") + ">" + esc(m) + "</span>";
    }).join("");
    let html = "<div class=\"codec-scroll\">";
    html += "<div class=\"codec-head\"><span>FILE <b>" + String(i).padStart(2, "0") + "</b> / " +
      String(research.length).padStart(2, "0") + " &nbsp;//&nbsp; " + esc(d.code) + "</span>" +
      "<button class=\"codec-close\" aria-label=\"Close file\">&times;</button></div>";
    html += "<h2><span class=\"type\">" + esc(d.title) + "</span></h2>";
    html += "<div class=\"maturity " + esc(d.maturity.toLowerCase()) + "\">" + esc(d.maturity) + "</div>";
    html += "<p class=\"abstract\">" + esc(d.abstract) + "</p>";
    html += sec("Hypothesis", d.hypothesis);
    html += sec("Approach", d.approach);
    html += sec("Open questions", d.questions);
    html += "<div class=\"codec-sec\"><h3>COMPONENTS</h3><div class=\"codec-chips\">" + moons + "</div></div>";
    html += "</div>";
    if (/^https:\/\//i.test(d.repo || "")) {
      html += "<a class=\"repo-btn\" href=\"" + esc(d.repo) + "\" target=\"_blank\" rel=\"noopener noreferrer\">" +
        "<span>Open repository</span><span>&rarr;</span></a>";
    }
    codec.innerHTML = html;
    codec.querySelector(".type").style.setProperty("--n", d.title.length);
    codec.classList.add("open");
    codec.setAttribute("aria-hidden", "false");
    codec.querySelector(".codec-close").addEventListener("click", deselect);
  }

  function sec(title, text) {
    return "<div class=\"codec-sec\"><h3>" + esc(title.toUpperCase()) + "</h3><p>" + esc(text) + "</p></div>";
  }
})();
