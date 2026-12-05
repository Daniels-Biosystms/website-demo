{
  // the menu on a phone
  const btn = document.querySelector(".menu-btn");
  const nav = document.getElementById("nav");
  if (btn && nav) {
    btn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", (e) => {
      if (e.target.closest("a")) { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }
    });
  }

  // the home hero: gold traces rooted in the herd, one to each module's pad
  const fig = document.querySelector(".circuit-fig");
  if (fig) {
    const svg = fig.querySelector("svg");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const N = 5, PULSE = 2;                    // index of BioPulse in the suite
    const draw = () => {
      const W = fig.clientWidth, H = fig.clientHeight;
      if (!W || !H) return;
      const mid = W / 2, padY = H - 9, c = Math.min(14, H * 0.09);
      const pads = Array.from({ length: N }, (_, i) => (W * (2 * i + 1)) / (2 * N));
      const starts = pads.map((x) => mid + (x - mid) * 0.6);
      const turn = [0.3, 0.52, 0, 0.52, 0.3];
      const paths = pads.map((xp, i) => {
        const xs = starts[i];
        if (Math.abs(xp - xs) < 1) return `M${xs} 0V${padY}`;
        const d = Math.sign(xp - xs), y = H * turn[i];
        return `M${xs} 0V${y}L${xs + d * c} ${y + c}H${xp - d * c}L${xp} ${y + 2 * c}V${padY}`;
      });
      // the board around them: short traces and vias in loam, from a fixed seed so they stay put
      let s = 20261205;
      const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
      let bg = "";
      const count = Math.round(W / 70);
      for (let k = 0; k < count; k++) {
        const x = rnd() * W, y = H * (0.12 + rnd() * 0.5), down = H * (0.08 + rnd() * 0.22);
        const run = (rnd() < 0.5 ? -1 : 1) * (18 + rnd() * 70), cc = 8;
        const ex = x + run + Math.sign(run) * cc, ey = y + down + cc;
        bg += `<path class="tr-bg" d="M${x} ${y}V${y + down}L${x + Math.sign(run) * cc} ${y + down + cc}H${ex}"/>`;
        bg += `<circle class="via" cx="${ex + Math.sign(run) * 3}" cy="${ey}" r="3"/>`;
      }
      const traces = paths.map((p) => `<path class="tr" d="${p}"/>`).join("");
      const roots = starts.map((x) => `<circle class="root" cx="${x}" cy="2" r="3"/>`).join("");
      const padsSvg = pads.map((x) => `<circle class="pad" cx="${x}" cy="${padY}" r="8"/><circle class="pad-dot" cx="${x}" cy="${padY}" r="3"/>`).join("");
      const motion = `<animateMotion dur="3.2s" repeatCount="indefinite" path="${paths[PULSE]}" keyPoints="0;1;1" keyTimes="0;0.62;1" calcMode="linear"/>`;
      const pulse = still ? "" : `<circle class="pulse-halo" r="9">${motion}</circle><circle class="pulse" r="3.5">${motion}</circle>`;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      svg.innerHTML = bg + traces + roots + padsSvg + pulse;
    };
    const ro = new ResizeObserver(draw);
    ro.observe(fig);
  }

  // "Book a demo" picks BioPulse as the form's topic (on the home page, or arriving with ?topic=biopulse)
  const topic = document.getElementById("f-topic");
  const pick = (t) => { if (topic && t === "biopulse") topic.value = "Weight and health monitoring (BioPulse)"; };
  pick(new URLSearchParams(location.search).get("topic"));
  document.querySelectorAll("a[data-topic]").forEach((a) => a.addEventListener("click", () => pick(a.dataset.topic)));

  // the demo form sends nothing yet
  document.querySelectorAll("form[data-demo]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const note = form.querySelector(".form-note");
      note.textContent = "Thank you. This demo does not send messages yet: please write to chris@danielsbiosystems.com.";
      note.classList.add("sent");
    });
  });

  document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = String(new Date().getFullYear()); });
}
