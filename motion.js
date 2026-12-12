"use strict";

// Prototype timings use milliseconds. Keep the resting HTML readable before scripts run.
const portfolioMotion = (() => {
  const root = document.documentElement;
  const systemPreference = matchMedia("(prefers-reduced-motion: reduce)");
  const reduced = () => systemPreference.matches || root.dataset.reduce === "true";
  const running = new Set();

  function sequence(frames, update, finish) {
    let step = 0;
    let timer;
    function end() {
      clearTimeout(timer);
      running.delete(end);
      finish();
    }
    function next() {
      if (reduced() || step === frames.length) return end();
      const frame = frames[step++];
      update(frame);
      timer = setTimeout(next, frame.duration);
    }
    running.add(end);
    next();
  }

  function syncPreference() {
    if (reduced()) {
      resetPortrait();
      for (const finish of [...running]) finish();
    }
  }
  systemPreference.addEventListener("change", syncPreference);
  new MutationObserver(syncPreference).observe(root, {attributes:true, attributeFilter:["data-reduce"]});

  const inView = new IntersectionObserver(entries => {
    for (const entry of entries) {
      entry.target.classList.toggle("motion-offscreen", !entry.isIntersecting);
    }
  });
  document.querySelectorAll("main > section").forEach(section => inView.observe(section));

  const strip = layer("Tech Strip");
  const techGroup = document.createElement("div");
  techGroup.className = "tech-group";
  const techItems = [...strip.children].filter(el => !el.classList.contains("absolute"));
  const track = document.createElement("div");
  track.className = "tech-track";
  strip.prepend(track);
  techGroup.append(...techItems);
  // Include the separator after the last label so the wrap has the same spacing as every other pair.
  techGroup.append(layer("Sep", techGroup).cloneNode(true));
  const repeatedGroup = techGroup.cloneNode(true);
  repeatedGroup.setAttribute("aria-hidden", "true");
  repeatedGroup.inert = true;
  track.append(techGroup, repeatedGroup);
  strip.tabIndex = 0;

  const portrait = layer("Profile Photo", $("#home")).closest('[data-reveal="hero"]');
  portrait.classList.add("interactive-portrait");
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
  function resetPortrait() {
    portrait.style.removeProperty("--pitch");
    portrait.style.removeProperty("--yaw");
  }
  portrait.addEventListener("pointermove", event => {
    if (event.pointerType !== "mouse" || !finePointer.matches || reduced()) return;
    const rect = portrait.getBoundingClientRect();
    const fraction = (position, start, length) => Math.max(-0.5, Math.min(0.5, (position - start) / length - 0.5));
    portrait.style.setProperty("--pitch", -8 * fraction(event.clientY, rect.top, rect.height) + "deg");
    portrait.style.setProperty("--yaw", 10 * fraction(event.clientX, rect.left, rect.width) + "deg");
  });
  portrait.addEventListener("pointerleave", resetPortrait);
  portrait.addEventListener("pointercancel", resetPortrait);
  finePointer.addEventListener("change", resetPortrait);

  const preview = layer("TravelCRM Preview", $("#projects"));
  named("Bar ", preview).forEach((bar, index) => {
    bar.style.setProperty("--bar-delay", index * 55 + "ms");
  });
  const chartEntrance = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    if (!reduced()) preview.classList.add("chart-entered");
    chartEntrance.disconnect();
  }, {threshold:0.2});
  chartEntrance.observe(preview);

  const counterValues = {
    "Contributions": ["0","385","770","1027","1194","1284"],
    "Current streak": ["0 days","4 days","7 days","10 days","11 days","12 days"],
    "Pull requests": ["0","11","22","30","34","37"]
  };
  function count(el) {
    const label = el.dataset.name.slice("Stat / ".length);
    const values = counterValues[label];
    const number = el.querySelector("p");
    sequence(values.slice(0,-1).map(text => ({text,duration:90})),
      frame => { number.textContent = frame.text; },
      () => { number.textContent = values.at(-1); });
  }
  const reveal = new IntersectionObserver(entries => {
    for (const {target,isIntersecting} of entries) {
      if (!isIntersecting) continue;
      reveal.unobserve(target);
      if (target.dataset.reveal) target.classList.add("is-revealing");
      else count(target);
    }
  }, {threshold:.08});
  document.querySelectorAll('[data-reveal="section"]').forEach(el => reveal.observe(el));
  for (const label of Object.keys(counterValues)) {
    const el = layer("Stat / "+label,$("#github"));
    if (el) reveal.observe(el);
  }

  const ticker = node("209:1026");
  const roles = [ticker.textContent, "Full-stack web products", "Cloud-ready pipelines"];
  ticker.classList.add("role-stack");
  ticker.setAttribute("aria-label",roles.join(", "));
  ticker.replaceChildren(...roles.map(text => {
    const span = document.createElement("span");
    span.textContent = text;
    span.setAttribute("aria-hidden","true");
    return span;
  }));

  const weeklyBars = [...layer("Weekly Bars Loop").children];
  const targetHeights = [46,32,56,40,62,46,74,52,80,56,68,76];
  weeklyBars.forEach((bar,i) => {
    const height = parseFloat(getComputedStyle(bar).height);
    bar.style.setProperty("--bar-scale",targetHeights[i]/height);
  });
  [...layer("Time Split Loop").children].forEach((bar,i) => {
    bar.style.setProperty("--bar-width",[66,98,60][i]+"px");
  });

  // Align to the rendered links so the active pill also works with browser font scaling.
  const links = layer("Links",$("#navigation"));
  const buttons = [...links.children].filter(el => el.matches("button"));
  const pill = layer("Pill",links), dot = layer("Pill Dot",links);
  function setActive(id) {
    const label = id === "ask" ? "ask ai" : id;
    const button = buttons.find(b => b.dataset.name.slice(5).toLowerCase() === label);
    if (!button || !button.offsetWidth) return;
    pill.style.left = button.offsetLeft+"px";
    pill.style.width = button.offsetWidth+"px";
    dot.style.left = (button.offsetLeft+(button.offsetWidth-dot.offsetWidth)/2)+"px";
    buttons.forEach(b => {
      if (b === button) b.setAttribute("aria-current","location");
      else b.removeAttribute("aria-current");
    });
  }
  const currentSection = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
  }, {rootMargin:"-12% 0px -78% 0px"});
  ["home","about","skills","projects","ask","experience","contact"].forEach(id => currentSection.observe(document.getElementById(id)));
  new ResizeObserver(() => {
    const active = buttons.find(b => b.hasAttribute("aria-current"));
    setActive(active ? active.dataset.name.slice(5).toLowerCase() : "home");
  }).observe(links);

  function showReply(container, reply) {
    if (reduced()) { container.append(reply); container.scrollTop=container.scrollHeight; return; }
    const bubble = document.createElement("div");
    bubble.className = "typing-bubble";
    bubble.setAttribute("role","status");
    bubble.setAttribute("aria-label","Preparing reply");
    const dots = Array.from({length:3}, () => document.createElement("i"));
    bubble.append(...dots);
    container.append(bubble);
    container.scrollTop = container.scrollHeight;
    sequence([0,1,2,0,1,2].map((active,i) => ({active,duration:i===5?250:400})),
      frame => dots.forEach((dot,i) => dot.classList.toggle("active",i===frame.active)),
      () => {
        const atBottom = container.scrollHeight-container.scrollTop-container.clientHeight < 4;
        bubble.replaceWith(reply);
        if (atBottom) container.scrollTop=container.scrollHeight;
      });
  }
  return {reduced, setActive, showReply};
})();

