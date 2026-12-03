/* ============================================================
   87Actual / Lab: the exhibit map
   Data lives in data/exhibits.json. Edit that file, not this one,
   to add or change exhibits.
   ============================================================ */

(function () {
  "use strict";

  const mapEl   = document.getElementById("map");
  const panelEl = document.getElementById("panel");
  const countEl = document.getElementById("count");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  fetch("data/exhibits.json")
    .then(function (res) { return res.json(); })
    .then(init)
    .catch(function (err) {
      mapEl.textContent = "Could not load exhibits: " + err.message;
    });

  function init(data) {
    // ---------- Build the graph ----------
    const exhibits = data.exhibits.map(function (e, i) {
      return Object.assign({}, e, {
        kind: e.status === "Future" ? "future" : "exhibit",
        isExhibit: true,
        num: String(i + 1).padStart(2, "0"),
        label: e.title
      });
    });
    const concepts = data.concepts.map(function (c) {
      return Object.assign({}, c, { kind: "concept", isExhibit: false });
    });
    const nodes = exhibits.concat(concepts);
    const byId = new Map(nodes.map(function (n) { return [n.id, n]; }));

    const links = data.links.map(function (pair) {
      const a = byId.get(pair[0]), b = byId.get(pair[1]);
      return { source: a, target: b, kind: (a.isExhibit && b.isExhibit) ? "depends" : "uses" };
    });

    const neighbors = new Map(nodes.map(function (n) { return [n.id, new Set()]; }));
    links.forEach(function (l) {
      neighbors.get(l.source.id).add(l.target.id);
      neighbors.get(l.target.id).add(l.source.id);
    });

    countEl.textContent = String(exhibits.length).padStart(2, "0");

    // ---------- Sizes ----------
    function radius(n) {
      if (n.kind === "concept") return 5 + Math.min(neighbors.get(n.id).size, 3) * 1.5;
      return 22 + neighbors.get(n.id).size * 2;
    }

    // ---------- SVG scaffold ----------
    let width = mapEl.clientWidth, height = mapEl.clientHeight;

    const svg = d3.select(mapEl).append("svg")
      .attr("role", "img")
      .attr("aria-label", "Map of builds and the concepts they use");

    const world = svg.append("g").attr("class", "world");

    // Drifting background motes, like dust in gallery light
    const motes = d3.range(28).map(function () {
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: 6 + Math.random() * 34,
        dx: (Math.random() - 0.5) * 0.08,
        dy: (Math.random() - 0.5) * 0.08
      };
    });
    const moteSel = svg.insert("g", ".world").attr("class", "motes")
      .selectAll("circle").data(motes).join("circle")
      .attr("class", "mote")
      .attr("r", function (d) { return d.r; })
      .attr("cx", function (d) { return d.x; })
      .attr("cy", function (d) { return d.y; });

    if (!reduceMotion) {
      d3.timer(function () {
        moteSel.attr("cx", function (d) {
          d.x += d.dx; if (d.x < -40) d.x = width + 40; if (d.x > width + 40) d.x = -40; return d.x;
        }).attr("cy", function (d) {
          d.y += d.dy; if (d.y < -40) d.y = height + 40; if (d.y > height + 40) d.y = -40; return d.y;
        });
      });
    }

    const linkSel = world.append("g").attr("class", "links")
      .selectAll("line").data(links).join("line")
      .attr("class", function (d) { return "link " + d.kind; });

    const nodeSel = world.append("g").attr("class", "nodes")
      .selectAll("g").data(nodes).join("g")
      .attr("class", function (d) { return "node " + d.kind; })
      .attr("tabindex", 0)
      .attr("role", "button")
      .attr("aria-label", function (d) {
        return d.isExhibit ? "Exhibit " + d.num + ": " + d.title : "Concept: " + d.label;
      });

    // Spray-paint halo, shown on hover and selection
    nodeSel.append("circle")
      .attr("class", "halo")
      .attr("r", function (d) { return radius(d) * 1.9; })
      .attr("fill", function (d) { return d.isExhibit ? "var(--purple)" : "var(--cyan)"; })
      .attr("filter", "url(#spray)");

    nodeSel.append("circle")
      .attr("class", "body")
      .attr("r", radius);

    nodeSel.filter(function (d) { return d.isExhibit; })
      .append("text")
      .attr("class", "num")
      .attr("text-anchor", "middle")
      .attr("dy", "0.35em")
      .text(function (d) { return d.num; });

    nodeSel.append("text")
      .attr("class", "label")
      .attr("text-anchor", "middle")
      .attr("y", function (d) { return -radius(d) - 10; })
      .text(function (d) { return d.label; });

    // ---------- Physics ----------
    const sim = d3.forceSimulation(nodes)
      .force("link", d3.forceLink(links)
        .distance(function (l) { return l.kind === "depends" ? 210 : 95; })
        .strength(function (l) { return l.kind === "depends" ? 0.25 : 0.7; }))
      .force("charge", d3.forceManyBody()
        .strength(function (d) { return d.isExhibit ? -900 : -140; }))
      .force("collide", d3.forceCollide()
        .radius(function (d) { return radius(d) + (d.isExhibit ? 46 : 18); }))
      .force("x", d3.forceX(width / 2).strength(0.04))
      .force("y", d3.forceY(height / 2).strength(0.06))
      .on("tick", ticked);

    if (reduceMotion) { sim.stop(); for (let i = 0; i < 300; i++) sim.tick(); ticked(); }

    function ticked() {
      linkSel
        .attr("x1", function (d) { return d.source.x; })
        .attr("y1", function (d) { return d.source.y; })
        .attr("x2", function (d) { return d.target.x; })
        .attr("y2", function (d) { return d.target.y; });
      nodeSel.attr("transform", function (d) { return "translate(" + d.x + "," + d.y + ")"; });
    }

    // Drag a node to rearrange the wall
    nodeSel.call(d3.drag()
      .on("start", function (event, d) {
        if (!event.active) sim.alphaTarget(0.25).restart();
        d.fx = d.x; d.fy = d.y;
      })
      .on("drag", function (event, d) { d.fx = event.x; d.fy = event.y; })
      .on("end", function (event, d) {
        if (!event.active) sim.alphaTarget(0);
        d.fx = null; d.fy = null;
      }));

    // ---------- Pan and zoom ----------
    const zoom = d3.zoom()
      .scaleExtent([0.4, 2.5])
      .on("zoom", function (event) { world.attr("transform", event.transform); });
    svg.call(zoom).on("dblclick.zoom", null);

    // ---------- Selection ----------
    let current = null;

    nodeSel.on("click", function (event, d) { event.stopPropagation(); select(d.id); });
    nodeSel.on("keydown", function (event, d) {
      if (event.key === "Enter" || event.key === " ") { event.preventDefault(); select(d.id); }
    });
    svg.on("click", function () { if (current) close(); });

    document.addEventListener("keydown", function (event) {
      if (!document.getElementById("rnd").hidden) return;   // the R&D room handles its own keys
      if (event.key === "Escape" && !document.getElementById("entrance").hidden) { document.getElementById("enter").click(); return; }
      if (event.key === "Escape" && current) close();
    });

    function select(id) {
      const d = byId.get(id);
      if (!d) return;
      current = d;
      const near = neighbors.get(id);

      svg.classed("has-selection", true);
      nodeSel
        .classed("selected", function (n) { return n.id === id; })
        .classed("near", function (n) { return near.has(n.id); });
      linkSel.classed("lit", function (l) { return l.source.id === id || l.target.id === id; });

      setNav(null);
      renderPanel(d);
      centerOn(d);
      history.replaceState(null, "", "#" + id);
    }

    function close() {
      current = null;
      svg.classed("has-selection", false);
      nodeSel.classed("selected", false).classed("near", false);
      linkSel.classed("lit", false);
      panelEl.classList.remove("open");
      document.body.classList.remove("panel-open");
      panelEl.setAttribute("aria-hidden", "true");
      setNav(null);
      history.replaceState(null, "", location.pathname);
    }

    // Move the camera so the node sits in the open space beside the panel
    function centerOn(d) {
      const narrow = window.innerWidth <= 720;
      const panelW = narrow ? 0 : panelEl.offsetWidth;
      const visibleW = width - panelW;
      const targetY = narrow ? height * 0.22 : height / 2;
      const k = 1.15;
      const t = d3.zoomIdentity
        .translate(visibleW / 2, targetY)
        .scale(k)
        .translate(-d.x, -d.y);
      svg.transition().duration(reduceMotion ? 0 : 850).ease(d3.easeCubicInOut).call(zoom.transform, t);
    }

    // ---------- The exhibit panel ----------
    function esc(s) {
      return String(s).replace(/[&<>"']/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c];
      });
    }

    // Only https: and mailto: links from the data file ever become links
    function safeUrl(u) {
      return typeof u === "string" && /^(https:\/\/|mailto:)/i.test(u);
    }

    function renderPanel(d) {
      const connected = Array.from(neighbors.get(d.id)).map(function (id) { return byId.get(id); });
      const chips = connected.map(function (n) {
        return "<button class=\"chip" + (n.isExhibit ? " exhibit-chip" : "") + "\" data-id=\"" + esc(n.id) + "\">" +
          esc(n.label) + "</button>";
      }).join("");

      let html = "<div class=\"panel-scroll\">";
      html += "<div class=\"panel-head\"><span>" + (d.isExhibit ? "Wing &middot; " + esc(d.wing) : "Concept") + "</span>";
      html += "<span>" + (d.isExhibit ? "<b>" + d.num + "</b> / " + String(exhibits.length).padStart(2, "0") : "") + "</span>";
      html += "<button class=\"close\" aria-label=\"Close\">&times;</button></div>";

      if (d.isExhibit) {
        const statusClass = d.status.toLowerCase().replace(/\s+/g, "-");
        html += "<div class=\"exhibit-no\">EXHIBIT " + d.num + "</div>";
        html += "<h2 id=\"panel-title\">" + esc(d.title) + "</h2>";
        html += "<svg class=\"spray-line\" viewBox=\"0 0 180 14\" aria-hidden=\"true\"><path filter=\"url(#spray)\" d=\"M4 9 C 40 3, 90 12, 176 5\"/></svg>";
        html += "<p class=\"lede\">" + esc(d.lede) + "</p>";
        html += "<div class=\"stamp " + statusClass + "\">" + esc(d.status) + "</div>";
        html += section("The problem", d.problem);
        html += section("Architecture", d.architecture);
        html += section("What broke", d.broke);
        html += section("What it proves", d.proves);
      } else {
        html += "<div class=\"exhibit-no\">CONCEPT</div>";
        html += "<h2 id=\"panel-title\">" + esc(d.label) + "</h2>";
        html += "<svg class=\"spray-line\" viewBox=\"0 0 180 14\" aria-hidden=\"true\"><path filter=\"url(#spray)\" d=\"M4 9 C 40 3, 90 12, 176 5\"/></svg>";
        html += "<p class=\"lede\">" + esc(d.blurb || "") + "</p>";
      }

      html += "<div class=\"section\"><h3>CONNECTS TO</h3><div class=\"chips\">" + chips + "</div></div>";
      html += "</div>";

      if (d.isExhibit) {
        const i = exhibits.indexOf(d);
        const prev = exhibits[(i - 1 + exhibits.length) % exhibits.length];
        const next = exhibits[(i + 1) % exhibits.length];
        html += "<div class=\"panel-foot\">";
        html += "<button data-id=\"" + esc(prev.id) + "\"><small>PREV</small>" + esc(prev.title) + "</button>";
        html += "<button data-id=\"" + esc(next.id) + "\"><small>NEXT</small>" + esc(next.title) + "</button>";
        html += "</div>";
      }

      panelEl.innerHTML = html;
      document.body.classList.add("panel-open");
      panelEl.classList.add("open");
      panelEl.setAttribute("aria-hidden", "false");

      panelEl.querySelector(".close").addEventListener("click", close);
      panelEl.querySelectorAll("[data-id]").forEach(function (b) {
        b.addEventListener("click", function () { select(b.getAttribute("data-id")); });
      });
    }

    function section(title, text) {
      return "<div class=\"section\"><h3>" + esc(title.toUpperCase()) + "</h3><p>" + esc(text) + "</p></div>";
    }

    // ---------- Resize ----------
    window.addEventListener("resize", function () {
      width = mapEl.clientWidth; height = mapEl.clientHeight;
      sim.force("x", d3.forceX(width / 2).strength(0.04))
         .force("y", d3.forceY(height / 2).strength(0.06))
         .alpha(0.3).restart();
    });

    // ---------- About and contact ----------
    const site = data.site || {};
    const navButtons = document.querySelectorAll(".nav [data-page]");

    function setNav(name) {
      navButtons.forEach(function (b) {
        b.setAttribute("aria-current", b.getAttribute("data-page") === name ? "true" : "false");
      });
    }

    navButtons.forEach(function (b) {
      b.addEventListener("click", function () { openPage(b.getAttribute("data-page")); });
    });

    function openPage(name) {
      const page = site[name];
      if (!page) return;
      current = { id: name, page: true };
      svg.classed("has-selection", false);
      nodeSel.classed("selected", false).classed("near", false);
      linkSel.classed("lit", false);
      setNav(name);

      let html = "<div class=\"panel-scroll\">";
      html += "<div class=\"panel-head\"><span>" + esc(page.kicker) + "</span><span></span>";
      html += "<button class=\"close\" aria-label=\"Close\">&times;</button></div>";
      html += "<h2 id=\"panel-title\" class=\"page-title\">" + esc(page.title) + "</h2>";
      html += "<svg class=\"spray-line\" viewBox=\"0 0 180 14\" aria-hidden=\"true\"><path filter=\"url(#spray)\" d=\"M4 9 C 40 3, 90 12, 176 5\"/></svg>";

      if (name === "about") {
        html += "<div class=\"statement\">";
        page.lines.forEach(function (line, i) {
          html += "<p" + (i === 3 ? " class=\"strong\"" : "") + ">" + esc(line) + "</p>";
        });
        html += "</div>";
        if (page.signature) {
          html += "<p class=\"sig panel-sig\">&mdash; " + esc(page.signature) + "</p>";
        }
        if (page.passage) {
          html += "<blockquote class=\"passage\"><p>" + esc(page.passage) + "</p></blockquote>";
        }
      }

      if (name === "contact") {
        html += "<p class=\"lede\">" + esc(page.lede) + "</p>";
        html += "<ul class=\"contact-list\">";
        page.items.forEach(function (it) {
          const val = safeUrl(it.href)
            ? "<a href=\"" + esc(it.href) + "\" rel=\"noopener noreferrer\">" + esc(it.value) + "</a>"
            : "<code>" + esc(it.value) + "</code>";
          html += "<li><span class=\"k\">" + esc(it.label) + "</span><span class=\"v\">" + val + "</span></li>";
        });
        html += "</ul>";
      }

      html += "</div>";
      panelEl.innerHTML = html;
      document.body.classList.add("panel-open");
      panelEl.classList.add("open");
      panelEl.setAttribute("aria-hidden", "false");
      panelEl.querySelector(".close").addEventListener("click", close);
      history.replaceState(null, "", "#" + name);
    }

    // ---------- The entrance ----------
    const entrance = document.getElementById("entrance");
    const enterBtn = document.getElementById("enter");

    function seenBefore() {
      try { return localStorage.getItem("87actual-entered") === "1"; } catch (e) { return false; }
    }

    // Split the welcome and signature into words, each dissolving in turn
    let wordsReady = false;
    function prepareWords() {
      let i = 0;
      const step = 0.09, start = 0.6;
      entrance.querySelectorAll(".welcome > span, .sig > span").forEach(function (line, n, all) {
        if (!wordsReady) {
          const words = line.textContent.trim().split(/\s+/);
          line.textContent = "";
          words.forEach(function (w, k) {
            const s = document.createElement("span");
            s.className = "w";
            s.textContent = w;
            line.appendChild(s);
            if (k < words.length - 1) line.appendChild(document.createTextNode(" "));
          });
        }
        const isSig = line.parentElement.classList.contains("sig");
        line.querySelectorAll(".w").forEach(function (w) {
          // the signature waits a beat after the welcome
          const delay = start + i * step + (isSig ? 1.1 : 0);
          w.style.animationDelay = delay.toFixed(2) + "s";
          w.style.animationName = "none";
          void w.offsetWidth;            // restart the animation on replay
          w.style.animationName = "";
          i++;
        });
      });
      wordsReady = true;
      const total = start + i * step + 1.1 + 1.2;
      enterBtn.style.animationDelay = total.toFixed(2) + "s";
      enterBtn.style.animationName = "none";
      void enterBtn.offsetWidth;
      enterBtn.style.animationName = "";
      return total;
    }

    function showEntrance() {
      const total = prepareWords();
      document.body.classList.add("entering");
      entrance.classList.remove("leaving");
      entrance.hidden = false;
      setTimeout(function () { enterBtn.focus({ preventScroll: true }); }, reduceMotion ? 0 : (total + 0.9) * 1000);
    }

    function enter() {
      try { localStorage.setItem("87actual-entered", "1"); } catch (e) { /* private mode: fine */ }
      entrance.classList.add("leaving");
      document.body.classList.remove("entering");
      setTimeout(function () { entrance.hidden = true; }, reduceMotion ? 0 : 900);
    }

    enterBtn.addEventListener("click", enter);
    document.getElementById("mark").addEventListener("click", function () {
      if (current) close();
      showEntrance();
    });

    // ---------- Deep links: lab.symbrook.io/#ground opens that exhibit ----------
    const start = location.hash.slice(1);
    if (start && byId.has(start)) {
      setTimeout(function () { select(start); }, reduceMotion ? 0 : 900);
    } else if (start === "about" || start === "contact") {
      openPage(start);
    } else if (start === "rnd" || start.indexOf("rnd-") === 0) {
      // the R&D room opens itself (js/rnd.js)
    } else if (!seenBefore()) {
      showEntrance();
    }
  }
})();
